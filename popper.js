// @ts-check
/**
 * 🧩 Valid Parentheses
 *
 * Given a string containing only the characters '(', ')', '{', '}', '[' and ']',
 * determine if the input string is valid.
 *
 * A string is valid if:
 * 1. Open brackets are closed by the same type of bracket.
 * 2. Open brackets are closed in the correct order.
 *
 * Example:
 *   isValid("()")        → true
 *   isValid("()[]{}")    → true
 *   isValid("(]")        → false
 *   isValid("([)]")      → false
 *   isValid("{[]}")      → true
 *
 * @param {string} s - The string of brackets to validate.
 * @returns {boolean} True if the string is valid, otherwise false.
 */
function isValid(s) {
	// TODO: Implement this function
	return true;
}

/* ------------------------ Test Suite ------------------------ */

function testIsValid() {
	const tests = [
		{ input: "()", expected: true },
		{ input: "()[]{}", expected: true },
		{ input: "(]", expected: false },
		{ input: "([)]", expected: false },
		{ input: "{[]}", expected: true },
		{ input: "", expected: true },
		{ input: "(", expected: false },
		{ input: "(((((())))))", expected: true },
		{ input: "(((()", expected: false },
		{ input: "}}}}", expected: false },
	];

	let passed = 0;

	for (const { input, expected } of tests) {
		const result = isValid(input);
		const ok = result === expected;
		console.log(`${ok ? "✅" : "❌"} isValid("${input}") → ${result} (expected ${expected})`);
		if (ok) passed++;
	}

	console.log(`\n${passed}/${tests.length} tests passed.`);
}

// Run the tests
testIsValid();
