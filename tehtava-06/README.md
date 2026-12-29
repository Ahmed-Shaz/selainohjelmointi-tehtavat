## 1. JS-MODULE-T-1
### a. What are modules in JavaScript?
A module is a separate JavaScript file that holds its own code,
such as functions and data. Everything inside it is private by default,
and only what we `export` can be used in other files with `import`.

### b. What kinds of benefits can modules provide?
- The code stays organised, and it is easy to know which function or data is in which file.
- Names do not clash, because the same name can be used in different files.
- A module keeps its inner parts private, so one part cannot break another.
- We import only what we need, and the code is easy to reuse and change.

## 2. JS-MODULE-T-2

### Explain the following code lines from two different module systems.

```js
const { days, months } = require("date-names"); //CommonJS (older, Node.js).
```


```js
import { days, months } from "date-names"; //ES module (newer standard).
```


The first line uses CommonJS, the older module system of Node.js.
`require("date-names")` loads the package, and `{ days, months }`
takes only the `days` and `months` values out of it.

The second line uses ES modules, the newer standard system.
`import { days, months } from "date-names"` does the same job
with the `import` keyword.

Both lines give us `days` and `months` from the "date-names" package.
Only the module system and the syntax are different.

## 3. JS-MODULE-P-ES6

The code is in two files: `priceList.js` (the module) and `kohta3.js` (uses the module).
The module keeps `priceList` private and exports `setPriceList` and `getPrice`.
`getPrice` finds the item by its id, picks the unit price of the biggest
tier whose `qty` is not more than the quantity, and returns quantity x unit price.

Files: `priceList.js`, `kohta3.js`, `index.html` (loads the module in the browser).

I ran it with Live Server and checked the results in the browser console
(`getPrice(2, 150)` gives 300):

![Tulos](kuvat/kohta3.png)

## 4. JS-MODULE-P-COMMONJS

The same price list task, but with a CommonJS module.

Files: `priceList.cjs` (the module) and `kohta4.cjs` (uses the module).
I used the `.cjs` extension because `package.json` has `"type": "module"`,
so Node would otherwise treat `.js` files as ES modules.

The module has no `export` words. At the end of the file it uses
`module.exports = { setPriceList, getPrice };`, and the other file loads it with
`const { setPriceList, getPrice } = require("./priceList.cjs");`.
`priceList` stays private inside the module.

CommonJS does not run in the browser, so I ran it with Node.js
(`node kohta4.cjs`). `getPrice(2, 150)` gives 300:

![Tulos](kuvat/kohta4.png)