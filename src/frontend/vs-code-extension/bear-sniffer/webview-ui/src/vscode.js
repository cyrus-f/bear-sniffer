function getVsCodeApi() {
	if (typeof window !== 'undefined' && typeof window.acquireVsCodeApi === 'function') {
		if (!window.__bearSnifferVscode) {
			window.__bearSnifferVscode = window.acquireVsCodeApi();
		}
		return window.__bearSnifferVscode;
	}

	return {
		postMessage() {},
		getState() {
			return undefined;
		},
		setState() {},
	};
}

export const vscode = getVsCodeApi();
