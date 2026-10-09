
const vscode = require('vscode');
const path = require('path');
const fs = require('fs');
const { findErrors } = require('./finderrors');
const Severity = require('./webview-ui/src/resources/Severity').default;

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
	console.log('Congratulations, your extension "bear-sniffer" is now active!');

	const provider = new BearSnifferWebViewProvider(context);

	const disposable = vscode.commands.registerCommand('bear-sniffer.readActiveWindow', function () {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			vscode.window.showInformationMessage('No active editor');
			return;
		}

		vscode.commands.executeCommand('BearSnifferId.focus')

		provider.updateDiagnosticCollection(diagnosticCollection);
		provider.reloadSmells();
	});

	context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
	activate,
	deactivate,
};


class BearSnifferWebViewProvider {
	static viewId = 'BearSnifferId';

	constructor(context) {
		this._context = context;
		this._extensionUri = context.extensionUri;
		this._webview = undefined;
		this._targetUri = undefined;
		this._latestPayload = undefined;
		this._editor = undefined;
		this._diagnosticCollection = vscode.languages.createDiagnosticCollection('bear-sniffer');
		this.initialize_subscriptions();
	}

	initialize_subscriptions() {
		this._context.subscriptions.push(this._diagnosticCollection);

		this._context.subscriptions.push(
			vscode.window.registerWebviewViewProvider('BearSnifferId', this)
		);

		this._context.subscriptions.push(
			vscode.window.onDidChangeActiveTextEditor(() => (
				console.log("changedActiveTextEditor")
			))
		);

		this._context.subscriptions.push(
			vscode.workspace.onDidSaveTextDocument(() => (
				console.log("savedTextDocument")
			))
		);
	}

	resolveWebviewView(webviewView) {
		this._webview = webviewView.webview;

		this._webview.options = {
			enableScripts: true,
			localResourceRoots: [
				vscode.Uri.joinPath(this._extensionUri, 'webview-ui', 'dist'),
				vscode.Uri.joinPath(this._extensionUri, 'node_modules', '@vscode', 'dist'),
			],
		};

		this._webview.html = this._getHtmlForWebview(this._webview);
	
		this._webview.onDidReceiveMessage(this._handleMessage);
	}

	getActiveEditor() {
		return vscode.window.activeTextEditor;
	}

	updateEditor(editor) {
		if (this._editor === null) this._editor = editor;
		if (editor !== this._editor) this._editor = editor;
	}

	updateSmells(document, smells) {
		this._targetUri = document.uri;
		this._latestPayload = {
			type: 'updateSmells',
			smells,
			fileLabel: vscode.workspace.asRelativePath(document.uri, false),
		};
		this._postSmells();
	}

	publishDiagnostics(document, smells) {
		const toDiagnosticSeverity = (smellSeverity) => {
			const severity = Severity.toSeverity(smellSeverity);
			if (severity == Severity.critical) return vscode.DiagnosticSeverity.Error;
			if (severity == Severity.major) return vscode.DiagnosticSeverity.Warning;
			if (severity == Severity.minor) return vscode.DiagnosticSeverity.Information;
		};

		const diagnostics = smells.map((smell) => {
			const line = Math.max(0, Math.min(smell.startPosition.row, document.lineCount - 1));
			const range = document.lineAt(line).range;
			const diagnostic = new vscode.Diagnostic(
				range,
				`${smell.message}: ${smell.suggestion}`,
				toDiagnosticSeverity(smell.severity)
			);
			diagnostic.source = 'bear-sniffer';
			return diagnostic;
		});
	

		if (this._diagnosticCollection === null)
			this._diagnosticCollection = vscode.languages.createDiagnosticCollection('bear-sniffer')

		this._diagnosticCollection.set(document.uri, diagnostics);
	}

	_postSmells() {
		if (this._webview && this._latestPayload) {
			this._webview.postMessage(this._latestPayload);
		}
	}

	sortedSmells(smells) {
		return smells.sort((a, b) => {
			const aStartPos = a.startPosition.row;
			const bStartPos = b.startPosition.row;

			if (aStartPos < bStartPos) return -1;
			if (aStartPos > bStartPos) return 1;
			return 0;
		});
	}

	reloadSmells() {
		const editor = this.getActiveEditor();
		if (!editor) {
			vscode.window.showErrorMessage('No active editor selected');
			return;
		}
		this.updateEditor(editor);
		const document = this._editor.document;
		const smells = this.sortedSmells(findErrors(document.getText()));
		this.updateSmells(document, smells);
		this.publishDiagnostics(document, smells);
	}

	_handleMessage = async (message) => {
		if (!message) return;
		if (message.type === 'ready') {
			this._postSmells();
			return;
		}
		if (message.type === "reloadSmells") {
			this.reloadSmells();
			return;
		}

		if (message.type !== 'goToLine' || !this._targetUri) return;
		const doc = await vscode.workspace.openTextDocument(this._targetUri);
		await this._revealLine(doc, Number(message.line));
	}

	async _revealLine(document, lineOneBased) {
		const line = Math.max(0, Math.min(lineOneBased - 1, document.lineCount - 1));
		const editor = await vscode.window.showTextDocument(document, {
		preview: false,
		preserveFocus: false,
		});
		const range = editor.document.lineAt(line).range;
		editor.selection = new vscode.Selection(range.start, range.end);
		editor.revealRange(range, vscode.TextEditorRevealType.InCenter);
	}

	_getHtmlForWebview(webview) {
		const distUri = vscode.Uri.joinPath(this._extensionUri, 'webview-ui', 'dist');
		const indexPath = path.join(distUri.fsPath, 'index.html');

		if (!fs.existsSync(indexPath)) {
			return `
				<!DOCTYPE html>
				<html lang="en">
				<body>
					<p>Webview build is missing. Run <code>npm run build:webview</code> from the extension folder.</p>
				</body>
				</html>
			`;
		}

		const csp = [
			`default-src 'none'`,
			`img-src ${webview.cspSource} https: data:`,
			`script-src ${webview.cspSource}`,
			`style-src ${webview.cspSource} 'unsafe-inline'`,
			`font-src ${webview.cspSource}`,
		].join('; ');

		let html = fs.readFileSync(indexPath, 'utf8');
		html = html.replace(
			'<head>',
			`<head>
			<meta http-equiv="Content-Security-Policy" content="${csp}">`
		);
		html = html.replace(/(src|href)="(\.\/[^"]+)"/g, (_match, attr, src) => {
			const assetPath = src.replace(/^\.\//, '');
			const uri = webview.asWebviewUri(vscode.Uri.joinPath(distUri, assetPath));
			return `${attr}="${uri}"`;
		});

	return html;
	}
}
