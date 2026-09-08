const vscode = require('vscode');
const { findErrors } = require('./finderrors');
const { showSmellPanel } = require('./webviewPanel');
const { publishDiagnostics } = require('./diagnostics');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
	console.log('Congratulations, your extension "bear-sniffer" is now active!');

	const diagnosticCollection = vscode.languages.createDiagnosticCollection('bear-sniffer');
	context.subscriptions.push(diagnosticCollection);

	const disposable = vscode.commands.registerCommand('bear-sniffer.readActiveWindow', function () {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			vscode.window.showInformationMessage('No active editor');
			return;
		}

		const document = editor.document;
		const userCode = document.getText();
		const smells = findErrors(userCode);

		publishDiagnostics(diagnosticCollection, document, smells);
		showSmellPanel(context, document, smells);
	});

	context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
	activate,
	deactivate,
};
