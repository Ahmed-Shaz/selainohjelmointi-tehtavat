// Uses the PriceList module (priceList.js).
import { setPriceList, getPrice } from "./priceList.js";

// The price list from the task, plus our extra item (cup).
const myList = [
  {
    itemid: 1,
    itemname: "bottle",
    prices: [{ qty: 1, price: 1.25 }, { qty: 100, price: 1.1 }, { qty: 1000, price: 1.0 }]
  },
  {
    itemid: 2,
    itemname: "glass",
    prices: [{ qty: 1, price: 2.5 }, { qty: 50, price: 2.0 }, { qty: 200, price: 1.6 }]
  },
  // our extra item.
  {
    itemid: 3,
    itemname: "cup",
    prices: [{ qty: 1, price: 3.0 }, { qty: 10, price: 2.5 }, { qty: 100, price: 2.0 }]
  }
];
// Give the list to the module.
setPriceList(myList);

console.log(getPrice(2, 150));  // glass, 150
console.log(getPrice(1, 10));   // bottle, 10
console.log(getPrice(2, 250));  // glass, 250
console.log(getPrice(3, 20));   // cup, 20