## 1. JS-FUNCTION-P-LEAPYEAR-1

The function `isLeapYear` checks whether a given year is a leap year, which means a year when February has 29 days. It is written as a function declaration (ES5) in the file `kohta1.js`.

The function takes the year as a parameter and returns `true` or `false`. A year is a leap year if it is divisible by 4 and either not divisible by 100 or divisible by 400. For example, 2024 is a leap year, 1900 is not (it is divisible by 100 but not by 400), and 2000 is a leap year (it is divisible by 400).

The web page (`index.html`) has a heading, a text field where the user types a year, and a button "Check Leap Year". When the button is clicked, the year is read from the text field and checked with `isLeapYear`. Another function then shows the answer in a div below the button, for example "Year 2024 is a leap year" or "Year 1900 is not a leap year".

The code is in `kohta1.js` and the page is in `index.html`. I added comments to the code to explain how it works.

![Image](kuvat/kohta1.png)