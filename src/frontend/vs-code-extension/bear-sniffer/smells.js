/**
 * Placeholder Python smell detector. Tiny stand-in until a real analyser
 * is wired up.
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

		if (/except\s*:/.test(text)) {
			smells.push({
				line,
				message: 'Bare except',
				description: 'Catch a specific exception type (for example except ValueError) so real bugs are not swallowed.',
				severity: 'minor',
			});
		}

		if (/def\s+\w+\s*\([^)]*=\s*(\[\]|\{\})/.test(text)) {
			smells.push({
				line,
				message: 'Mutable default argument',
				description: 'Use None as the default and create a new list or dict inside the function. Mutable defaults are shared across calls.',
				severity: 'major',
			});
		}

		if (/==\s*None|None\s*==/.test(text)) {
			smells.push({
				line,
				message: 'Comparison to None',
				description: 'Write `is None` or `is not None` instead of `== None`. Identity is the usual check for None.',
				severity: 'critical',
			});
		}
	}

	return smells;
}

module.exports = {
	analyze,
};
