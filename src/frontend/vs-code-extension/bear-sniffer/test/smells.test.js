const assert = require('assert');
const { analyze } = require('../smells');

suite('Smell analyser', () => {
	test('returns no smells for empty input', () => {
		assert.deepStrictEqual(analyze(''), []);
		assert.deepStrictEqual(analyze(), []);
	});

	test('flags long lines, var, TODOs, and duplicates', () => {
		const userCode = [
			'var count = 1;',
			'const ok = true;',
			'const tooLong = "' + 'x'.repeat(120) + '";',
			'// TODO: finish this',
			'repeat();',
			'repeat();',
		].join('\n');

		const smells = analyze(userCode);
		const messages = smells.map((smell) => smell.message);

		assert.ok(messages.includes('Use of var'));
		assert.ok(messages.includes('Long line'));
		assert.ok(messages.includes('Unresolved TODO or FIXME'));
		assert.ok(messages.includes('Duplicated line'));
		assert.ok(smells.every((smell) => Number.isInteger(smell.line) && smell.line >= 1));
		assert.ok(smells.every((smell) => smell.suggestion.length > 0));
	});
});
