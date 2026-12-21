const isLeapYear = (year) => { // Function to check if a year is a leap year.
  try { // Start of try block to catch errors.
    if (year === undefined) { // Check if the year argument is missing.
      throw new Error("Missing argument year error"); // Throw an error if the year argument is missing.
    }  
    if (!Number.isInteger(year)) { // Check if the year argument is not an integer.
      throw new Error("Non-integer argument year error"); // Throw an error if the year argument is not an integer.
    }
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); // Return true if the year is a leap year, false otherwise.
  } catch (err) { // Catch any errors thrown in the try block.
    console.log(err.message); // Log the error message to the console..
  }
};
console.log(isLeapYear(2024)); // Test the function with a valid leap year.
console.log(isLeapYear(1900)); // Test the function with a valid non-leap year.
console.log(isLeapYear(0)); // Test the function with a valid leap year (year 0 is considered a leap year).
console.log(isLeapYear()); // Test the function with a missing argument (should throw an error).
console.log(isLeapYear(2024.5)); // Test the function with a non-integer argument (should throw an error).