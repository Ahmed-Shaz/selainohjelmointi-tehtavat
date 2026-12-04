// a) Output the even numbers from 20 to 200 to the console.
let line = "";
for (let i = 20; i <= 200; i += 2) {
    line += i + " ";
}
console.log(line);

// b) Sum items from the array deposits while the sum is less than 100. (Add the next deposit to the sum if the sum before the addition is less than 100.)
//  Example array: deposits = [12.11, 34.22, 31.95, 50.00, 22.50, 200.00]

const deposits = [12.11, 34.22, 31.95, 50.00, 22.50, 200.00];
let sum = 0;                     // initialize total to 0 

for (let deposit of deposits) {        // every deposit in the array
    if (sum < 100) {              // check if the total is less than 100
        sum += deposit;            // add the deposit to the total
    }
}
console.log(sum);     // Output the total sum to the console