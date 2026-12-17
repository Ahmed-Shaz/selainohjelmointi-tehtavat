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

## 4. JS-FUNCTION-T-UNDERSTAND-LIBRARY-FUNCTIONS-1

### a. What is the URL of the reference you found?

https://student.cs.uwaterloo.ca/~cs349/typescript-intro/javascript/16-array-methods.html

### b. What does it mean that an operation mutates an array in place?

It means the method changes the original array itself. After the call, the same array has new contents, and no new array is created. For example `push` adds an item to the end of the array, and `sort` puts the items of the array in a new order:

```js
const fruits = ["apple", "banana"];
fruits.push("cherry");
console.log(fruits); // ["apple", "banana", "cherry"] - the original changed

const numbers = [3, 1, 2];
numbers.sort();
console.log(numbers); // [1, 2, 3] - the original changed
```

### c. What does it mean that an operation returns a copy of an array?

It means the method does not touch the original array. It builds a new array with the result and returns it, so the original stays exactly as it was. For example `filter` returns a new array with only the items that pass the test, and `toSorted` returns a new sorted array:

```js
const numbers = [1, 2, 3, 4];
const bigNumbers = numbers.filter(n => n > 2);
console.log(bigNumbers); // [3, 4] - a new array
console.log(numbers);    // [1, 2, 3, 4] - the original did not change
```

A copy is useful when other parts of the program also use the original array and should not be surprised by changes.

## 5. JS-OBJECT-P-BASICS-1

The full code is in `kohta5.js` and has comments for each part. Here are the four snippets.

### 1. An object `book` with properties

An object literal is written with curly brackets. Each property has a name and a value, separated by a colon. The authors are stored in an array, because a book can have more than one author.

```js
const book = {
  isbn: "06-12-95",
  name: "Programming an Art",
  authors: ["Ahmed", "Me"],
  publicationDate: "2024-06-01"
};
```

### 2. Methods of the object

The methods are functions inside the object. Inside a method, `this` means the object that the method belongs to, so `this.isbn` is the isbn of `book`. The get methods return a value, and the set methods change a value.

```js
const book = {
  isbn: "06-12-95",
  name: "Programming an Art",
  authors: ["Ahmed", "Me"],
  publicationDate: "2024-06-01",
  getIsbn() {
    return this.isbn;
  },
  setIsbn(newIsbn) {
    this.isbn = newIsbn;
  },
  getAuthors() {
    return this.authors;
  },
  setAuthors(newAuthors) {
    this.authors = newAuthors;
  }
};

console.log(book.getIsbn());       // 06-12-95
book.setIsbn("11-11-11");
console.log(book.getIsbn());       // 11-11-11
console.log(book.getAuthors());    // ["Ahmed", "Me"]
book.setAuthors(["Sara"]);
console.log(book.getAuthors());    // ["Sara"]
```

### 3. Comparing two books by isbn

Two book objects model the same book if they have the same isbn. The names and the publication dates can be different (for example a second edition).

```js
const bookOne = { isbn: "111", name: "Learn JS", authors: ["Anna"], publicationDate: "2020-01-01" };
const bookTwo = { isbn: "111", name: "Learn JS (2nd edition)", authors: ["Anna"], publicationDate: "2023-01-01" };
const isSameBook = bookOne.isbn === bookTwo.isbn;
console.log(isSameBook); // true
```

### 4. Same values, same identity?

No. Two objects that are created separately do not have the same identity, even if all the property values are exactly the same. The `===` operator compares the identity of objects (whether it is the very same object in memory), not their content. Only a second name for the same object has the same identity.

```js
const bookX = { isbn: "333", name: "Same Book", authors: ["Anna"], publicationDate: "2021-01-01" };
const bookY = { isbn: "333", name: "Same Book", authors: ["Anna"], publicationDate: "2021-01-01" };
console.log(bookX === bookY); // false: same values, but two different objects

const bookZ = bookX;
console.log(bookX === bookZ); // true: it is the same object
```

### Result in the console

![Result](kuvat/kohta5.png)

## 6. JS-OBJECT-P-CONVERT-OUNCES-TO-GRAMS-1

### Function

`convertOuncesToGrams(measurements)` takes an array of measurement objects and returns a new array where all the weights are in grams with two decimals. The objects that are already in grams stay as they are.

One ounce is 28.3495 grams. A helper function `ouncesToGrams` does the calculation and rounds the result to two decimals with `Math.round(x * 100) / 100`. The main function uses `map` to go through the array. If the unit of an item is `"ounce"`, it creates a new object with the object spread syntax (`{ ...item }`) and changes the unit and the weight. Otherwise the item is returned as it is.

The original array is not changed, because `map` returns a new array and the changed items are new objects.

```js
const OUNCE_IN_GRAMS = 28.3495;

const ouncesToGrams = (ounces) => Math.round(ounces * OUNCE_IN_GRAMS * 100) / 100;

const convertOuncesToGrams = (measurements) => {
  return measurements.map(item =>
    item.unit === "ounce"
      ? { ...item, unit: "gram", weight: ouncesToGrams(item.weight) }
      : item
  );
};
```

### Example

```js
const measurements = [
  { batchid: 434, unit: "ounce", weight: 12.21 },
  { batchid: 414, unit: "gram", weight: 199.54 },
  { batchid: 522, unit: "ounce", weight: 18.88 }
];
console.log(convertOuncesToGrams(measurements));
// [{ batchid: 434, unit: "gram", weight: 346.15 },
//  { batchid: 414, unit: "gram", weight: 199.54 },
//  { batchid: 522, unit: "gram", weight: 535.24 }]
console.log(measurements); // the original array has not changed
```

The code is in `kohta6.js` and has comments for each part.

![Result](kuvat/kohta6.png)