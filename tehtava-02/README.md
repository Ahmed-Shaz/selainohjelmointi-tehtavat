## 1. JS-FUNCTION-P-LEAPYEAR-1

The function `isLeapYear` checks whether a given year is a leap year, which means a year when February has 29 days. It is written as a function declaration (ES5) in the file `kohta1.js`.

The function takes the year as a parameter and returns `true` or `false`. A year is a leap year if it is divisible by 4 and either not divisible by 100 or divisible by 400. For example, 2024 is a leap year, 1900 is not (it is divisible by 100 but not by 400), and 2000 is a leap year (it is divisible by 400).

The web page (`index.html`) has a heading, a text field where the user types a year, and a button "Check Leap Year". When the button is clicked, the year is read from the text field and checked with `isLeapYear`. Another function then shows the answer in a div below the button, for example "Year 2024 is a leap year" or "Year 1900 is not a leap year".

The code is in `kohta1.js` and the page is in `index.html`. I added comments to the code to explain how it works.

![Image](kuvat/kohta1.png)

## 2. JS-ARRAY-P-CONTAINS-NUMBER-1

### Function

`containsNumber(numbers, aNumber)` checks whether a number can be found in an array. It returns `true` if the number is in the array and `false` if it is not. The array can contain any numbers, so the function works with any list that is given to it.

The function is written as an ES5 function expression and stored in a variable:

```js
var containsNumber = function (numbers, aNumber) {
  return numbers.indexOf(aNumber) !== -1;
};
```

`indexOf` returns the position of the number in the array, or `-1` if the number is not found. So when the result is not `-1`, the number is in the array. I used `indexOf` instead of `includes`, because `includes` is not part of ES5.

### Web page

The page shows the example array `6, 4, 2, 5, 9, 7, 5, 7, 2`. The user types a number in the text field and presses the "Check Number" button. The page then shows one of these messages:

- `Array contains the number x`
- `Array doesn't contain the number x`

The code is in `kohta2.js` and has comments for every part. I used `var` for the variables because the task requires ES5.

Number found (2):

![Number found](kuvat/kohta2a.png)

Number not found (8):

![Number not found](kuvat/kohta2b.png)