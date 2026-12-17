const OUNCE_IN_GRAMS = 28.3495; // 1 ounce = 28.3495 grams

const ouncesToGrams = (ounces) => Math.round(ounces * OUNCE_IN_GRAMS * 100) / 100; // Round to 2 decimal places.

const convertOuncesToGrams = (measurements) => { // Convert ounces to grams in the measurements array.
  return measurements.map(item => // Use map to create a new array with converted values.
    item.unit === "ounce" // Check if the unit is ounces.
      ? { ...item, unit: "gram", weight: ouncesToGrams(item.weight) } // If true, return a new object with unit changed to grams and weight converted.
      : item // If false, return the original item unchanged.
  );
};


const measurements = [ // Example measurements array.
  { batchid: 434, unit: "ounce", weight: 12.21 }, // This item will be converted to grams.
  { batchid: 414, unit: "gram", weight: 199.54 }, // This item will remain unchanged.
  { batchid: 522, unit: "ounce", weight: 18.88 } // This item will be converted to grams.
];
console.log(convertOuncesToGrams(measurements)); // Call the function and log the converted measurements to the console.
console.log(measurements); // Log the original measurements array to show it remains unchanged.