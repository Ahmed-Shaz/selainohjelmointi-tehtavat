## 1.JS-ERROR-T-ERROR-VS-IF-1
### In your program logic, when should you use if statements and when error handling? Give a justified explanation.
​I use an if statement for normal, expected situations where everything is working fine. For example, in a music app, if the user leaves the search bar empty, I just show all the songs. Nothing went wrong, so a simple if handles it easily.
 ​On the other hand, I use error handling (throw and try...catch) when a function cannot finish its job because something is actually broken or invalid. For example, in a withdrawMoney function, if someone tries to take out -50 dollars, the function can't proceed, so it throws an error. That error travels up to the main part of the app, which knows how to handle it—like showing a red warning message and asking the user to enter a valid amount.
 ​In short: normal flow uses if, real problems use errors.

## 2.JS-ERROR-P-LEAPYEAR-1
### In exercise 2, task 1 (JS-FUNCTION-P-LEAPYEAR-1) you wrote the function isLeapYearthat takes one argument, year. Develop the function further so that it throws two different kinds of errors when called incorrectly: If the function is called without an argument, it throws an error with the message "Missing argument year error". If the function is called with a non-integer argument, it throws an error with the message "Non-integer argument year error". In this task, write the try...catch statement inside the function and output the error message on the console. Note: the argument value 0 is not an error.

The code with comments is in `kohta2.js`.

![Tulos](kuvat/kohta2.png)

## 3.JS-ERROR-P-LEAPYEAR-2
### Change the implementation of the previous task so that the try...catch statement is moved to an enclosing function tryIsLeapYear. The errors are still thrown inside isLeapYear.

The code with comments is in `kohta3.js`.

![Tulos](kuvat/kohta3.png)

## JS-ERROR-P-LEAPYEAR-3 
### Change the implementation of the previous task so that also throwing the errors is done in the enclosing function tryIsLeapYear.

The code with comments is in `kohta4.js`.

![Tulos](kuvat/kohta4.png)