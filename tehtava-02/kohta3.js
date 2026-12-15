const convertToMinutesFormat = (hoursInHundredths) => { // Convert hours in hundredths to "hours:minutes" format.
  const value = parseFloat(String(hoursInHundredths).replace(",", ".")); // Replace comma with dot for decimal conversion..
  const hours = Math.floor(value); // Get the whole number of hours.
  const minutes = Math.round((value - hours) * 60); // Calculate the remaining minutes by subtracting the whole hours and multiplying by 60.
  const paddedMinutes = minutes < 10 ? "0" + minutes : minutes; // Pad single-digit minutes with a leading zero for proper formatting.
  return hours + ":" + paddedMinutes; // Return the formatted string in "hours:minutes" format.
};

// console.log(convertToMinutesFormat("3,40"));
// console.log(convertToMinutesFormat("14,80"));
// console.log(convertToMinutesFormat("3.40"));
// console.log(convertToMinutesFormat("14.80"));
// console.log(convertToMinutesFormat("0.15"));

const showMinutesResult = (hoursText, converted) => { // Display the conversion result in the HTML element with id "hoursResult".
  const resultDiv = document.getElementById("hoursResult"); // Get the result div element by its ID.
  resultDiv.textContent = hoursText + " hours is " + converted + " in hours and minutes."; // Set the text content of the result div to show the original hours and the converted format.
};

const handleConvertClick = () => { // Handle the click event for the convert button.
  const hoursText = document.getElementById("hoursInput").value; // Get the value from the input field with id "hoursInput".
  showMinutesResult(hoursText, convertToMinutesFormat(hoursText)); // Call the showMinutesResult function to display the conversion result.
};

document.getElementById("convertButton").addEventListener("click", handleConvertClick); // Add an event listener to the convert button to trigger the handleConvertClick function when clicked.
