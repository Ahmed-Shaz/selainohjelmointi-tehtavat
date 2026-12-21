// Builds a register number like AX-12 from letters and digits.
const buildRegisterNumber = (theLetters, theDigits) => { // Function to build a register number from letters and digits.
  const lettersRegex = /^[A-VX-Z]{2,3}$/;   // 2-3 capital letters, W is not allowed
  const digitsRegex = /^[1-9]\d{0,2}$/;     // 1-3 digits, first digit is not 0

  if (!lettersRegex.test(theLetters)) { // Check if the letters match the regex pattern.
    throw new Error("Invalid register number letters"); // Throw an error if the letters are invalid.
  } 
  if (!digitsRegex.test(theDigits)) { // Check if the digits match the regex pattern.
    throw new Error("Invalid register number digits"); // Throw an error if the digits are invalid.
  }
  return `${theLetters}-${theDigits}`; // Return the formatted register number as a string.
};

// Test cases: three valid and three invalid
const tests = [["AX", "12"], ["UUI", "6"], ["GFS", "200"], ["X", "100"], ["YUT", "020"], ["WWW", "100"]]; // Array of test cases with valid and invalid register numbers.

for (const [letters, digits] of tests) { // Loop through each test case, destructuring the letters and digits.
  try { // Start of try block to catch errors.
    console.log(buildRegisterNumber(letters, digits)); // Call the buildRegisterNumber function and log the result to the console.
  } catch (err) { // Catch any errors thrown in the try block.
    console.log(err.message); // Log the error message to the console if an error occurs.
  }
}