function isLeapYear(year) { // Function to determine if a given year is a leap year.
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); // A year is a leap year if it is divisible by 4, but not divisible by 100, unless it is also divisible by 400.
}

function showLeapYearResult(year, isLeap) { // Function to display the result of the leap year check.
  var resultDiv = document.getElementById("leapYearResult");   // Get the div element where the result will be displayed.
  if (isLeap) { // If the year is a leap year, display the appropriate message.
    resultDiv.textContent = "Year " + year + " is a leap year."; // Set the text content of the result div to indicate that the year is a leap year.
  } else { // If the year is not a leap year, display the appropriate message.
    resultDiv.textContent = "Year " + year + " is not a leap year."; // Set the text content of the result div to indicate that the year is not a leap year.
  }
}

function handleLeapYearClick() { // Function to handle the click event for checking if a year is a leap year.
  var text = document.getElementById("yearInput").value; // Get the value entered by the user in the input field with id "yearInput".
  var year = parseInt(text, 10); // Parse the input value as an integer in base 10.
  showLeapYearResult(year, isLeapYear(year)); // Call the showLeapYearResult function with the year and the result of the isLeapYear function to display whether the year is a leap year or not.
}

document.getElementById("checkLeapYearButton").addEventListener("click", handleLeapYearClick); // Add an event listener to the button with id "checkLeapYearButton" that calls the handleLeapYearClick function when the button is clicked.