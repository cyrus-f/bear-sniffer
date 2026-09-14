const fs = require('fs');
const path = require('path');
const vscode = require('vscode');

/** @type {vscode.WebviewPanel | undefined} */
let panel;
/** @type {vscode.Uri | undefined} */
let targetUri;
/** @type {{ type: string, smells: unknown[], fileLabel: string } | undefined} */
let latestPayload;

/**
 * @param {vscode.Webview} webview
 * @param {vscode.Uri} extensionUri
 */
function getHtml(webview, extensionUri) {
	const distUri = vscode.Uri.joinPath(extensionUri, 'webview-ui', 'dist');
	const indexPath = path.join(distUri.fsPath, 'index.html');

	if (!fs.existsSync(indexPath)) {
		return `<!DOCTYPE html>
<html lang="en">
<body>
	<p>Webview build is missing. Run <code>npm run build:webview</code> from the extension folder.</p>
</body>
</html>`;
	}

	const csp = [
		`default-src 'none'`,
		`img-src ${webview.cspSource} https: data:`,
		`script-src ${webview.cspSource}`,
		`style-src ${webview.cspSource} 'unsafe-inline'`,
		`font-src ${webview.cspSource}`,
	].join('; ');

	const codiconsUri = webview.asWebviewUri(
		vscode.Uri.joinPath(extensionUri, 'node_modules', '@vscode', 'codicons', 'dist', 'codicon.css')
	);
	console.log(codiconsUri.toString);

	let html = fs.readFileSync(indexPath, 'utf8');
	html = html.replace(
		'<head>',
		`<head>
		<meta http-equiv="Content-Security-Policy" content="${csp}">
		<link rel="stylesheet" href="${codiconsUri}"></link>`
	);
	html = html.replace(/(src|href)="(\.\/[^"]+)"/g, (_match, attr, src) => {
		const assetPath = src.replace(/^\.\//, '');
		const uri = webview.asWebviewUri(vscode.Uri.joinPath(distUri, assetPath));
		return `${attr}="${uri}"`;
	});

	return html;
}

/**
 * @param {vscode.TextDocument} document
 * @param {number} lineOneBased
 */
async function revealLine(document, lineOneBased) {
	const line = Math.max(0, Math.min(lineOneBased - 1, document.lineCount - 1));
	const editor = await vscode.window.showTextDocument(document, {
		preview: false,
		preserveFocus: false,
	});
	const range = editor.document.lineAt(line).range;
	editor.selection = new vscode.Selection(range.start, range.end);
	editor.revealRange(range, vscode.TextEditorRevealType.InCenter);
}

/**
 * @param {vscode.WebviewPanel} webviewPanel
 */
function postSmells(webviewPanel) {
	if (latestPayload) {
		webviewPanel.webview.postMessage(latestPayload);
	}
}

/**
 * Open or reuse the results panel and send smell JSON to the React app.
 *
 * @param {vscode.ExtensionContext} context
 * @param {vscode.TextDocument} document
 * @param {{ line: number, message: string, suggestion: string, severity: string }[]} smells
 */
function showSmellPanel(context, document, smells) {
	targetUri = document.uri;
	latestPayload = {
		type: 'updateSmells',
		smells,
		fileLabel: vscode.workspace.asRelativePath(document.uri, false),
	};

	if (!panel) {
		panel = vscode.window.createWebviewPanel(
			'bearSniffer',
			'Bear Sniffer',
			vscode.ViewColumn.Beside,
			{
				enableScripts: true,
				retainContextWhenHidden: true,
				localResourceRoots: [
					vscode.Uri.file(path.join(context.extensionPath, 'webview-ui', 'dist')),
					vscode.Uri.file(path.join(context.extensionPath, 'node_modules', '@vscode', 'codicons', 'dist'))
				],
			}
		);

		panel.onDidDispose(() => {
			panel = undefined;
			targetUri = undefined;
		}, null, context.subscriptions);

		panel.webview.onDidReceiveMessage(async (message) => {
			if (!message) {
				return;
			}
			if (message.type === 'ready' && panel) {
				postSmells(panel);
				return;
			}
			if (message.type !== 'goToLine' || !targetUri) {
				return;
			}
			const doc = await vscode.workspace.openTextDocument(targetUri);
			await revealLine(doc, Number(message.line));
		}, null, context.subscriptions);

		panel.webview.html = getHtml(panel.webview, context.extensionUri);
	} else {
		postSmells(panel);
	}

	panel.reveal(vscode.ViewColumn.Beside);
}

module.exports = {
	showSmellPanel,
};
