const assert = require('assert');
const { analyze } = require('../smells');

suite('Smell analyser', () => {
	test('returns no smells for empty input', () => {
		assert.deepStrictEqual(analyze(''), []);
		assert.deepStrictEqual(analyze(), []);
	});

	test('flags a few Python smells', () => {
		const userCode = [
			'def append_item(item, items=[]):',
			'    try:',
			'        value = item',
			'    except:',
			'        value = None',
			'    if value == None:',
			'        return items',
			'    items.append(value)',
			'    return items',
		].join('\n');

		const smells = analyze(userCode);
		const messages = smells.map((smell) => smell.message);

		assert.ok(messages.includes('Mutable default argument'));
		assert.ok(messages.includes('Bare except'));
		assert.ok(messages.includes('Comparison to None'));
		assert.ok(smells.every((smell) => Number.isInteger(smell.line) && smell.line >= 1));
		assert.ok(smells.every((smell) => smell.suggestion.length > 0));
	});
});
