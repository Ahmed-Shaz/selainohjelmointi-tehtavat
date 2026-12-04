// 6. array properties
let distances = [165, 626, 148, 12, 81, 181];
// a). Write a code snippet that returns the length of the array.
console.log(distances.length);

// b). Write a code snippet that adds the distances 8,
//  533 and 76 to the end of the array in this order, one distance at a time. Use an array method.
distances.push(8); // add 8 to the end of the array
distances.push(533); // add 533 to the end of the array
distances.push(76); // add 76 to the end of the array
console.log(distances);

//c). Write a code snippet that removes the number 148 from the array.
//  Use array methods. Tip: one of the methods could be splice. 
distances.splice(2, 1);  //148 is at index 2, remove 1 element
console.log(distances);
//also
distances.splice(distances.indexOf(148), 1); // find index of 148 and remove it
console.log(distances);