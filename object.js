// Object in javaScript is a collection of properties, where each property is a key-value pair.
// A property's value can be a primitive value, another object, or a function.
// Objects are used to store and manipulate data in JavaScript.
// Objects can be created using object literals, constructors, or classes.

//Object Literal Syntax
const person = {
  FirstName: "John",
  lastName: "Doe",
  age: 30,
  fullName: function () {
    return this.FirstName + " " + this.lastName;
  },
};

//Object Constructor is a function that is used to create objects.
// It is called with the `new` keyword and can have properties and methods defined within it.
// The `this` keyword refers to the instance of the object being created.
const car = new Object();
car.make = "Toyota";
car.model = "Camry";
car.year = 2020;

//Class Syntax in javaScript is a syntactical sugar over the existing prototype-based inheritance and constructor functions.
// it provides a more familiar and concise way to create objects and deal with inheritance.
// classes can have constructors, methods, and static properties.
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }
}

//example of creating an object using the literal syntax

const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925,
};

console.log(book.title); //Output: The Great Gatsby
console.log(book.author); //Output: F.Scott Fitzgerald
console.log(book.year); //Output: 1925

// creating an empty object using literal syntax
const Student = {};

// add properties to the object
Student.name = "Alice";
Student.age = "20";
Student.grade = "A";

//update a property of the Object
Student.age = 21;

//delete a property from the object
delete Student.grade;

//check if a property exist in the object
console.log("name" in Student);
console.log("grade" in Student);

console.log(Student); // Output: {name: "Alice", age: 21, grade: undefined }

//array method can be used to manipulate object as well. for example, you can use the Object.
