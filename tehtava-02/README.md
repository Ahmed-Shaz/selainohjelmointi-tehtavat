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

## 3. JS-FUNCTION-P-CONVERT-TO-MINUTE-FORMAT-1

### Function

`convertToMinutesFormat(hoursInHundredths)` converts hours given in hundredths into hours and minutes in the format `h:mm` (for example `3.40` becomes `3:24`). It is written as an ES6 arrow function.

It accepts all four formats: `x.xx`, `xx.xx`, `x,xx` and `xx,xx`. A comma is replaced with a dot first, and then the text is turned into a number with `parseFloat`.

The function works like this:

1. `Math.floor` gives the whole hours (3.40 gives 3).
2. The decimal part is multiplied by 60 and rounded with `Math.round`, which gives the minutes (0.40 * 60 = 24).
3. If the minutes are less than 10, a `0` is added in front, so that for example `0.15` becomes `0:09`.

```js
const convertToMinutesFormat = (hoursInHundredths) => {
  const value = parseFloat(String(hoursInHundredths).replace(",", "."));
  const hours = Math.floor(value);
  const minutes = Math.round((value - hours) * 60);
  const paddedMinutes = minutes < 10 ? "0" + minutes : minutes;
  return hours + ":" + paddedMinutes;
};
```

Examples:

| Input | Result |
|---|---|
| 3.40 | 3:24 |
| 3.20 | 3:12 |
| 0.15 | 0:09 |
| 14.80 | 14:48 |

### Web page

The user types an amount of hours in the text field (with a dot or a comma) and presses the "Convert" button. The page shows the result, for example `5.25 hours is 5:15 in hours and minutes`.

The code is in `kohta3.js` and has comments for each part.

![Result](kuvat/kohta3.png)