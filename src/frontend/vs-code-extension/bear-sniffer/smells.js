/**
 * Placeholder smell detector. Returns educational findings until a real
 * analyser is wired up.
 *
 * @param {string} userCode
 * @returns {{ line: number, message: string, suggestion: string, severity: 'warning' | 'information' }[]}
 */
function analyze(userCode) {
	if (typeof userCode !== 'string' || userCode.length === 0) {
		return [];
	}

	const lines = userCode.split(/\r?\n/);
	/** @type {{ line: number, message: string, suggestion: string, severity: 'warning' | 'information' }[]} */
	const smells = [];

	for (let i = 0; i < lines.length; i++) {
		const text = lines[i];
		const line = i + 1;

		if (text.length > 100) {
			smells.push({
				line,
				message: 'Long line',
				suggestion: 'Break this line into smaller statements or extract a helper so it stays under 100 characters and is easier to read.',
				severity: 'warning',
			});
		}

		if (/\bTODO\b|\bFIXME\b/i.test(text)) {
			smells.push({
				line,
				message: 'Unresolved TODO or FIXME',
				suggestion: 'Finish the leftover work or turn it into a tracked issue so students do not ship placeholder comments.',
				severity: 'information',
			});
		}

		if (/\bvar\s+\w/.test(text)) {
			smells.push({
				line,
				message: 'Use of var',
				suggestion: 'Prefer const, or let if the binding must be reassigned. var is function-scoped and easier to misuse.',
				severity: 'warning',
			});
		}

		if (/catch\s*\([^)]*\)\s*\{\s*\}/.test(text) || /catch\s*\{\s*\}/.test(text)) {
			smells.push({
				line,
				message: 'Empty catch block',
				suggestion: 'Handle the error, rethrow it, or log a useful message. Swallowing errors hides bugs.',
				severity: 'warning',
			});
		}
	}

	for (let i = 1; i < lines.length; i++) {
		const prev = lines[i - 1].trim();
		const curr = lines[i].trim();
		if (prev.length > 0 && prev === curr) {
			smells.push({
				line: i + 1,
				message: 'Duplicated line',
				suggestion: 'Remove the repeated statement or extract the shared logic into a function or loop.',
				severity: 'information',
			});
		}
	}

	return smells;
}

module.exports = {
	analyze,
};
