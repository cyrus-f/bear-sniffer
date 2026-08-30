const vscode = require('vscode');
const crypto = require('crypto');

/** @type {vscode.WebviewPanel | undefined} */
let panel;
/** @type {vscode.Uri | undefined} */
let targetUri;

/**
 * @param {vscode.Webview} webview
 * @param {{ line: number, message: string, suggestion: string, severity: string }[]} smells
 * @param {string} fileLabel
 */
function getHtml(webview, smells, fileLabel) {
	const nonce = crypto.randomBytes(16).toString('hex');
	const csp = [
		`default-src 'none'`,
		`style-src ${webview.cspSource} 'nonce-${nonce}'`,
		`script-src 'nonce-${nonce}'`,
	].join('; ');

	const cards = smells.length === 0
		? `<p class="empty">No code smells found in ${escapeHtml(fileLabel)}.</p>`
		: smells.map((smell) => `
			<details class="card ${escapeHtml(smell.severity)}" data-line="${Number(smell.line)}">
				<summary>
					<span class="badge">${escapeHtml(smell.severity)}</span>
					<span class="title">${escapeHtml(smell.message)}</span>
					<button type="button" class="goto" data-line="${Number(smell.line)}" aria-label="Go to line ${Number(smell.line)}">Line ${Number(smell.line)}</button>
				</summary>
				<p class="suggestion">${escapeHtml(smell.suggestion)}</p>
			</details>
		`).join('');

	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta http-equiv="Content-Security-Policy" content="${csp}">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Bear Sniffer</title>
	<style nonce="${nonce}">
		:root {
			color-scheme: light dark;
		}
		body {
			margin: 0;
			padding: 16px;
			font-family: var(--vscode-font-family);
			font-size: var(--vscode-font-size);
			color: var(--vscode-foreground);
			background: var(--vscode-editor-background);
		}
		h1 {
			margin: 0 0 4px;
			font-size: 1.1rem;
		}
		.meta {
			margin: 0 0 16px;
			opacity: 0.8;
		}
		.card {
			border: 1px solid var(--vscode-widget-border, var(--vscode-panel-border));
			border-radius: 6px;
			margin-bottom: 8px;
			background: var(--vscode-sideBar-background);
		}
		.card.warning {
			border-left: 3px solid var(--vscode-editorWarning-foreground, #d19a66);
		}
		.card.information {
			border-left: 3px solid var(--vscode-editorInfo-foreground, #61afef);
		}
		summary {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 10px 12px;
			cursor: pointer;
			list-style: none;
		}
		summary::-webkit-details-marker {
			display: none;
		}
		.badge {
			text-transform: uppercase;
			font-size: 0.7rem;
			letter-spacing: 0.04em;
			opacity: 0.8;
		}
		.title {
			flex: 1;
			font-weight: 600;
		}
		.goto {
			border: 1px solid var(--vscode-button-border, transparent);
			background: var(--vscode-button-secondaryBackground);
			color: var(--vscode-button-secondaryForeground);
			border-radius: 4px;
			padding: 2px 8px;
			cursor: pointer;
			font: inherit;
		}
		.suggestion {
			margin: 0;
			padding: 0 12px 12px 12px;
			line-height: 1.45;
		}
		.empty {
			opacity: 0.8;
		}
	</style>
</head>
<body>
	<h1>Bear Sniffer</h1>
	<p class="meta">${smells.length} smell${smells.length === 1 ? '' : 's'} in ${escapeHtml(fileLabel)}</p>
	${cards}
	<script nonce="${nonce}">
		const vscode = acquireVsCodeApi();
		function goToLine(line) {
			vscode.postMessage({ type: 'goToLine', line: Number(line) });
		}
		document.querySelectorAll('.card').forEach((card) => {
			const summary = card.querySelector('summary');
			summary.addEventListener('click', (event) => {
				if (event.target.closest('.goto')) {
					event.preventDefault();
					event.stopPropagation();
				}
				goToLine(card.dataset.line);
			});
		});
	</script>
</body>
</html>`;
}

/**
 * @param {string} value
 */
function escapeHtml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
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
 * Open or reuse the results panel and render smell cards.
 *
 * @param {vscode.ExtensionContext} context
 * @param {vscode.TextDocument} document
 * @param {{ line: number, message: string, suggestion: string, severity: string }[]} smells
 */
function showSmellPanel(context, document, smells) {
	targetUri = document.uri;
	const fileLabel = vscode.workspace.asRelativePath(document.uri, false);

	if (!panel) {
		panel = vscode.window.createWebviewPanel(
			'bearSniffer',
			'Bear Sniffer',
			vscode.ViewColumn.Beside,
			{
				enableScripts: true,
				retainContextWhenHidden: true,
			}
		);

		panel.onDidDispose(() => {
			panel = undefined;
			targetUri = undefined;
		}, null, context.subscriptions);

		panel.webview.onDidReceiveMessage(async (message) => {
			if (!message || message.type !== 'goToLine' || !targetUri) {
				return;
			}
			const doc = await vscode.workspace.openTextDocument(targetUri);
			await revealLine(doc, Number(message.line));
		}, null, context.subscriptions);
	}

	panel.webview.html = getHtml(panel.webview, smells, fileLabel);
	panel.reveal(vscode.ViewColumn.Beside);
}

module.exports = {
	showSmellPanel,
};
