//Member class
//Make class Membera class with a getter method fullName, a method age(),
// and a static method Member.fromObject(obj). Convert data.js objects to Member objects.
class Member { // Define the Member class
  constructor(firstName, lastName, birthYear) { // Constructor to initialize the member's first name, last name, and birth year
    this.firstName = firstName; // Assign the first name to the instance
    this.lastName = lastName; // Assign the last name to the instance
    this.birthYear = birthYear; // Assign the birth year to the instance
  } 
  get fullName() { // Getter method to return the full name of the member
    return `${this.firstName} ${this.lastName}`; // Return the full name by concatenating first name and last name
  }
  age() { // Method to calculate the age of the member
    const currentYear = new Date().getFullYear(); // Get the current year
    return currentYear - this.birthYear; // Calculate and return the age by subtracting the birth year from the current year
  }
  static fromObject(obj) { // Static method to create a Member instance from an object
    return new Member(obj.firstName, obj.lastName, obj.birthYear); // Create and return a new Member instance using the properties from the object
  }
}
const members = [ // Array of member objects with their details
  { id: 1, firstName: "Aino", lastName: "Korhonen", city: "Oulu", birthYear: 2008, paid: true },
  { id: 2, firstName: "Eetu", lastName: "Mäkinen", city: "Kemi", birthYear: 2007, paid: false },
  { id: 3, firstName: "Sara", lastName: "Niemi", city: "Oulu", birthYear: 2009, paid: true },
  { id: 4, firstName: "Jere", lastName: "Laine", city: "Rovaniemi", birthYear: 2008, paid: false },
  { id: 5, firstName: "Ella", lastName: "Heikkinen", city: "Kemi", birthYear: 2007, paid: true },
  { id: 6, firstName: "Onni", lastName: "Lehtonen", city: "Rovaniemi", birthYear: 2009, paid: false }
];
const objects = []; // Initialize an empty array to hold Member instances
for (const obj of members) { // Loop through each member object in the members array
  objects.push(Member.fromObject(obj));    // Convert the member object to a Member instance and add it to the objects array
}

for (const m of objects) { // Loop through each Member instance in the objects array
  console.log(m.fullName, m.age()); // Print the full name and age of the member using the getter and method defined in the Member class
}