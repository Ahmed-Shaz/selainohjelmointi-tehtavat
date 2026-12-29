// This module keeps the price list private and calculates prices.

// Private variable: other files cannot see or change it directly
let priceList = [];

// Other files give us the price list through this function
function setPriceList(thePriceList) {
  priceList = thePriceList;
}

// Returns the total price for the given item and quantity
function getPrice(itemId, quantity) {
  // Find the item in the price list by its id
  const item = priceList.find((p) => p.itemid === itemId);

  // Find the right unit price for this quantity
  let unitPrice = 0;
  for (const tier of item.prices) {
    // a tier counts when we buy at least its minimum quantity (qty)
    if (quantity >= tier.qty) {
      unitPrice = tier.price; // remember it; a later, bigger tier may replace it
    }
  }

  // total price = quantity x unit price
  return quantity * unitPrice;
}

// Make these two functions available to other files
module.exports = { setPriceList, getPrice };