const vscode = require('vscode');

/**
 * @param {string} severity
 * @returns {vscode.DiagnosticSeverity}
 */
function toDiagnosticSeverity(severity) {
	if (severity === 'error') {
		return vscode.DiagnosticSeverity.Error;
	}
	if (severity === 'warning') {
		return vscode.DiagnosticSeverity.Warning;
	}
	return vscode.DiagnosticSeverity.Information;
}

/**
 * @param {vscode.DiagnosticCollection} collection
 * @param {vscode.TextDocument} document
 * @param {{ line: number, message: string, suggestion: string, severity: string }[]} smells
 */
function publishDiagnostics(collection, document, smells) {
	const diagnostics = smells.map((smell) => {
		const line = Math.max(0, Math.min(smell.startPosition.row - 1, document.lineCount - 1));
		const range = document.lineAt(line).range;
		const diagnostic = new vscode.Diagnostic(
			range,
			`${smell.message}: ${smell.suggestion}`,
			toDiagnosticSeverity(smell.severity)
		);
		diagnostic.source = 'bear-sniffer';
		return diagnostic;
	});

	collection.set(document.uri, diagnostics);
}

module.exports = {
	publishDiagnostics,
};
