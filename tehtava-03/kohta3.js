const isLeapYear = (year) => { // Function to check if a year is a leap year.
    // 1. throw if year is undefined
  if (year === undefined) { // Check if the year argument is missing.
    throw new Error("Missing argument year error"); // Throw an error if the year argument is missing.
  } 
  // 2. throw if year is not an integer
  if (!Number.isInteger(year)) { // Check if the year argument is not an integer.
    throw new Error("Non-integer argument year error"); // Throw an error if the year argument is not an integer.
  }
  // 3. return the leap year result
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); // Return true if the year is a leap year, false otherwise.
};

const tryIsLeapYear = (year) => { // Function to test isLeapYear with error handling.
  try { // Start of try block to catch errors.
    const result = isLeapYear(year); // Call isLeapYear and store the result.
    console.log(result); // Log the result to the console.
  } catch (err) { // Catch any errors thrown in the try block.
    console.log(err.message); // Log the error message to the console.
  }
};

tryIsLeapYear(2024); // Test the function with a valid leap year.
tryIsLeapYear(1900); // Test the function with a valid non-leap year.
tryIsLeapYear(0); // Test the function with a valid leap year (year 0 is considered a leap year).
tryIsLeapYear(); // Test the function with a missing argument (should throw an error).
tryIsLeapYear(2024.5); // Test the function with a non-integer argument (should throw an error).