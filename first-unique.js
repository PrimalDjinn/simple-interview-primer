/**
 * 🧩 Find the First Non-Repeating Character
 *
 * Write a function that takes a string and returns the first character
 * that does *not* repeat anywhere in the string.
 *
 * If all characters repeat or the string is empty, return `null`.
 *
 * Example:
 *   firstUniqueChar("swiss") // "w"
 *   firstUniqueChar("aabbcc") // null
 *
 * Requirements:
 * - The function should be case-sensitive ("A" and "a" are different).
 * - Optimize for readability and efficiency.
 *
 * @param {string} str - The input string to analyze.
 * @returns {string|null} The first non-repeating character, or null if none exist.
 */
function firstUniqueChar(str) {
	// TODO: Implement this function
	return null; // placeholder
}

/* ------------------------ Test Suite ------------------------ */

function testFirstUniqueChar() {
	const tests = [
		{ input: "swiss", expected: "w" },
		{ input: "aabbcc", expected: null },
		{ input: "AaBbC", expected: "A" },
		{ input: "aabbccddee", expected: null },
		{ input: "abcdabc", expected: "d" },
		{ input: "", expected: null },
		{ input: "a", expected: "a" },
	];

	let passed = 0;

	for (const { input, expected } of tests) {
		const result = firstUniqueChar(input);
		const ok = result === expected;
		console.log(
			`${ok ? "✅" : "❌"} firstUniqueChar("${input}") → ${result} (expected ${expected})`
		);
		if (ok) passed++;
	}

	console.log(`\n${passed}/${tests.length} tests passed.`);
}

// Run the tests
testFirstUniqueChar();
