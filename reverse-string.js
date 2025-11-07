/**
 * 🧩 Reverse a String
 *
 * Write a function that takes a string and returns it reversed.
 *
 * Example:
 *   reverseString("hello") // "olleh"
 *
 * Requirements:
 * - Do not use String.prototype.reverse() directly on the string.
 * - Handle empty strings gracefully.
 *
 * @param {string} str - The input string to reverse.
 * @returns {string} The reversed string.
 */
function reverseString(str) {
	// TODO: Implement this function
	return ""; // placeholder
}

/* ------------------------ Test Suite ------------------------ */

function testReverseString() {
	const tests = [
		{ input: "hello", expected: "olleh" },
		{ input: "abc", expected: "cba" },
		{ input: "", expected: "" },
		{ input: "A", expected: "A" },
		{ input: "racecar", expected: "racecar" },
		{ input: "12345", expected: "54321" },
	];

	let passed = 0;

	for (const { input, expected } of tests) {
		const result = reverseString(input);
		const ok = result === expected;
		console.log(
			`${ok ? "✅" : "❌"} reverseString("${input}") → "${result}" (expected "${expected}")`
		);
		if (ok) passed++;
	}

	console.log(`\n${passed}/${tests.length} tests passed.`);
}

// Run the tests
testReverseString();
