// 4) JS-GENERAL-P-BASICS-2 (2 points)
// Do the exercise "FizzBuzz" from the book (Exercises, chapter 2).
let line = "";
for (let i = 1; i <= 100; i++) {       //loop from 1 to 100
    if (i % 3 === 0 && i % 5 === 0) { // check if the number is divisible by both 3 and 5
        line += "FizzBuzz ";  // append "FizzBuzz" to the line
    } else if (i % 3 === 0) { // check if the number is divisible by 3
        line += "Fizz "; // append "Fizz" to the line
    } else if (i % 5 === 0) { // check if the number is divisible by 5
        line += "Buzz "; // append "Buzz" to the line
    } else { // if the number is not divisible by 3 or 5
        line += i + " "; // append the number to the line
    }
}
console.log(line); // output the final line to the console
