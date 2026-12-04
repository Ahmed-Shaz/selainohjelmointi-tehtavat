//Chessboard
// Eloquent JavaScript, Chapter 2: Chessboard .
// The size is given as a parameter, the default value is 8.
function chessboard(size = 8) {
let line = "";  // Initialize an empty string to build each line of the chessboard
for (let i = 0; i < size; i++) { // Loop through each row of the chessboard
  for (let j = 0; j < size; j++) { // Loop through each column of the chessboard
    if ((i + j) % 2 == 0) { // Check if the sum of the row and column indices is even
      line += " "; // If even, add a space to the line
    } else {
      line += "#"; // If odd, add a hash to the line
    }
  }
  console.log(line); // Print the constructed line for the current row
  line = ""; // Reset the line for the next row
    }
}
chessboard(); // Call the chessboard function with the default size of 8
chessboard(4); // Call the chessboard function with a size of 4
