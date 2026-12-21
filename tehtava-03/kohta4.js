const isLeapYear = (year) => { // Only calculates, no checks here.
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); // true if leap year, false if not.
};

const tryIsLeapYear = (year) => { // Checks the input, then calls isLeapYear.
  try { // Start of try block to catch errors.
    if (year === undefined) { // Check if the year argument is missing.
      throw new Error("Missing argument year error"); // Throw an error if it is missing.
    }
    if (!Number.isInteger(year)) { // Check if the year is not a whole number.
      throw new Error("Non-integer argument year error"); // Throw an error if it is not an integer.
    }
    const result = isLeapYear(year); // Input is fine, so calculate the result.
    console.log(result); // Show the result.
  } catch (err) { // Catch any error thrown in the try block.
    console.log(err.message); // Show the error message.
  }
};

tryIsLeapYear(2024); // valid leap year
tryIsLeapYear(1900); // valid, not a leap year
tryIsLeapYear(0); // year 0 is valid, not an error
tryIsLeapYear(); // missing argument, should throw
tryIsLeapYear(2024.5); // non-integer, should throw