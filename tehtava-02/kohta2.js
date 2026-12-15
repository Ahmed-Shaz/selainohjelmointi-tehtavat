var containsNumber = function (numbers, aNumber){ // returns true if the array contains the number, otherwise false
    return numbers.indexOf(aNumber) !== -1; // indexOf returns -1 if the number is not found in the array
};

// console.log(containsNumber([6, 4, 2, 5, 9, 7, 5, 7, 2], 5));
// console.log(containsNumber([6, 4, 2, 5, 9, 7, 5, 7, 2], 8));


var numbers = [6, 4, 2, 5, 9, 7, 5, 7, 2]; // the array of numbers to check against.

function showContainsResult(aNumber, contains) {   // displays the result of the check in the HTML page.
  var resultDiv = document.getElementById("numberResult"); // get the div element where the result will be displayed.
  if (contains) { // if the array contains the number, display a message indicating that.
    resultDiv.textContent = "Array contains the number " + aNumber; // set the text content of the result div to indicate that the number is found in the array.
  } else { // if the array does not contain the number, display a message indicating that.
    resultDiv.textContent = "Array doesn't contain the number " + aNumber; // set the text content of the result div to indicate that the number is not found in the array.
  }
}

function handleNumberClick() { // handles the click event of the "Check Number" button.
  var text = document.getElementById("numberInput").value; // get the value entered in the input field with id "numberInput".
  var aNumber = parseInt(text, 10); // convert the input text to an integer using base 10.
  showContainsResult(aNumber, containsNumber(numbers, aNumber)); // call the showContainsResult function to display whether the number is contained in the array or not.
}

document.getElementById("checkNumberButton").addEventListener("click", handleNumberClick); // add an event listener to the button with id "checkNumberButton" that calls the handleNumberClick function when clicked.