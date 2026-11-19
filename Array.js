// Array Methods in JavaScript

// 1. Creating and Accessing Arrays
let teaFlavors = ["green tea", "black tea", "oolong tea"];
// console.log(teaFlavors[0]);
// console.log(teaFlavors[1]);
// console.log(teaFlavors[2]);
//console.log(`The first tea flavor is: ${FirstTeaFlavor}`); // This line is commented out because FirstTeaFlavor is not defined

let cities = ["New York", "London", "Tokyo", "Paris"];
let favoriteCity = cities[2];
//console.log(`My favorite city is: ${favoriteCity}`);

//2. Modifying Arrays
let teaTypes = ["herbal tea", "white tea", "masala tea"];
teaTypes[1] = "chai tea"; // Modifying the second element
//console.log(`Updated tea types: ${teaTypes}`);

//3. Adding Elements to Arrays
let citiesValues = ["Sydney", "Mumbai"];
citiesValues.push("Berlin"); // Adding an element to the end
//console.log(`Cities after adding Berlin: ${citiesValues}`);

//4. Removing Elements from Arrays
let teaOrders = ["chai", "iced tea", "matcha", "earl grey"];
let lastOrder = teaOrders.pop(); // Removing the last element
//console.log(`Last tea order removed: ${lastOrder}`);

//5. Creating Copies of Arrays
let Popularteas = ["green tea", "oolong tea", "chai"];
let softCopyteas = [...Popularteas]; // Creating a shallow copy using the spread operator
// console.log(`Soft copy of popular teas: ${softCopyteas}`);
// console.log(`Original popular teas: ${Popularteas}`);

let topCities = ["New York", "London", "Tokyo"];
let hardCopyCities = JSON.parse(JSON.stringify(topCities)); // Creating a deep copy using JSON methods
// console.log(`Hard copy of top cities: ${hardCopyCities}`);
// topCities.push("Paris");

//6. Merging Arrays
let europeanCities = ["Paris", "Rome"];
let asianCities = ["Beijing", "Seoul"];
let worldCities = [...europeanCities, ...asianCities]; // Merging arrays using the spread operator
//console.log(`Merged world cities: ${worldCities}`);

//7. Array Length
let teaMenu = ["masala chai", "oolong tea", "green tea", "earl grey"];
let menuLength = teaMenu.length; // Getting the length of the array
console.log(`Number of tea options: ${menuLength}`);

//8. Checking for Elements in an Array
let cityBucketList = ["kyto", "paris", "new york", "london"];
let isLondonInList = cityBucketList.includes("london"); // Checking if "london" is in the array
console.log(`Is London in the bucket list? ${isLondonInList}`);
