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

## 5.JS-ERROR-T-ERROR-COMPARE-FUNCTIONS-1
### Compare the three ways of handling errors above. What are the main differences when writing and using them?

In this task I compared three ways to handle errors in the leap year function.

### Way 1: everything inside isLeapYear (task 2)
The function checks the input, throws the error, catches it and prints the message by itself.
- Good: it is the simplest way, everything is in one place.
- Bad: the function prints the message by itself, so the code that calls it does not know that something went wrong. It only gets `undefined`.

### Way 2: throw inside, catch outside (task 3)
`isLeapYear` checks the input and throws the errors. Another function, `tryIsLeapYear`, catches the errors and prints the message.
- Good: `isLeapYear` always protects itself, so a wrong input always gives an error. The caller decides how to show the message.
- Bad: I need to write two functions.

### Way 3: checks and throw outside (task 4)
`isLeapYear` only calculates. `tryIsLeapYear` checks the input, throws the errors and catches them.
- Good: `isLeapYear` is very short and clean.
- Bad: if someone calls `isLeapYear(2024.5)` directly, there is no check, so it gives a wrong answer (`false`) without any error.

### My choice
I would choose way 2. The function that does the work protects itself with `throw`, and the caller decides how to show the error. This is also how `validateMember` works in my Club Register.


