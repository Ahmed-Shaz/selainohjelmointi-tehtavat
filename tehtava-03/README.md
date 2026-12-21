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

## 6. JS-REGEX-T-EXPLAIN-1

### How do regular expressions consume their input?
A regex reads the text from left to right. Each part of the pattern takes some
characters from the text and moves forward. The next part starts from where the
last part stopped. If a part does not match, the regex goes back a little and
tries again (this is called backtracking), or it starts again from the next
character.

For example, `/\d+-\d+/` on `"Room 12-45 free"` skips `Room `, then `\d+` takes
`12`, `-` takes the dash and the last `\d+` takes `45`. The match is `12-45`.

### What do parentheses around a part of a regular expression cause?
Parentheses make a group. A group has two uses:
- It keeps a part of the pattern together, so `+` or `*` works on the whole
  group. For example, `/(ha)+/` matches `hahaha`.
- It saves that part of the match, so I can use it later with `match`.
  For example, `"KTR-482".match(/^([A-Z]{3})-(\d{3})$/)` gives the letters in
  `m[1]` and the digits in `m[2]`.

### What is the difference between Lazy and Greedy matching?
Greedy takes as much text as it can. Lazy (with `?`) takes as little as it can.

For the text `<b>hi</b> and <b>bye</b>`:
- `/<.*>/` (greedy) matches the whole text, from the first `<` to the last `>`.
- `/<.*?>/` (lazy) matches only `<b>`.

### When do you need the RegExp constructor instead of a regular expression literal?
I use a literal `/ /` when I already know the pattern when I write the code.
I use `new RegExp()` when the pattern comes from a variable, for example a word
that the user types in a search box: `new RegExp(word, "gi")`.

## 7.JS-REGEX-P-BUILD-REGISTER-NUMBER-1
The code with comments is in `kohta7.js`.

![Tulos](kuvat/kohta7.png)