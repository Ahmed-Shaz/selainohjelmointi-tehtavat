const isLeapYear = (year) => {
  // 1. throw if year is missing
  if (year === undefined) {
    throw new Error("Missing argument year error");
  }
  // 2. throw if year is not an integer
  if (!Number.isInteger(year)) {
    throw new Error("Non-integer argument year error");
  }
  // 3. return the leap year result
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
};

const tryIsLeapYear = (year) => {
  try {
    const result = isLeapYear(year);
    console.log(result);
  } catch (err) {
    console.log(err.message);
  }
};

tryIsLeapYear(2024);
tryIsLeapYear(1900);
tryIsLeapYear(0);
tryIsLeapYear();
tryIsLeapYear(2024.5);