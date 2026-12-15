const book = { // Object literal
  isbn: "06-12-95", // Property  
  name: "Programming an Art", // Property
  authors: ["Ahmed", "Me"], // Property
  publicationDate: "2024-06-01", // Property
    getIsbn() { // Method
    return this.isbn; // Accessing the property using 'this'
  }, 
    setIsbn(newIsbn) { // Method
    this.isbn = newIsbn; // Updating the property using 'this'
  },
    getAuthors() { // Method
    return this.authors; // Accessing the property using 'this'
  }, 
    setAuthors(newAuthors) { // Method
    this.authors = newAuthors; // Updating the property using 'this'
  },
};
console.log(book.getIsbn()); // read the isbn with the method
book.setIsbn("11-11-11"); // change the isbn with the method
console.log(book.getIsbn()); // read the new isbn
console.log(book.name); // Accessing the property directly
console.log(book.authors[0]); // Accessing the property directly
console.log(book.publicationDate); // Accessing the property directly
console.log(book.getAuthors()); // Accessing the property using the method
book.setAuthors(["Sara"]); // Updating the property using the method
console.log(book.getAuthors()); // Accessing the updated property using the method

const bookOne = { isbn: "111", name: "Learn JS", authors: ["Anna"], publicationDate: "2020-01-01" }; // Object literal
const bookTwo = { isbn: "111", name: "Learn JS (2nd edition)", authors: ["Anna"], publicationDate: "2023-01-01" }; // Object literal
const isSameBook = bookOne.isbn === bookTwo.isbn; //  Checking if the isbn property of bookOne is equal to the isbn property of bookTwo
console.log(isSameBook); // Output: true

const bookX = { isbn: "333", name: "Same Book", authors: ["Anna"], publicationDate: "2021-01-01" }; // Object literal
const bookY = { isbn: "333", name: "Same Book", authors: ["Anna"], publicationDate: "2021-01-01" }; // Object literal
console.log(bookX === bookY); // false: same values, but two different objects

const bookZ = bookX; // bookZ points to the same object as bookX
console.log(bookX === bookZ); // true: it is the same object