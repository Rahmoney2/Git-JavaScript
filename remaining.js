// // map is a function that takes an array and a callback function,
// // and returns a new array with the results of calling the callback on each element of the original array.

// function map(array, callback) { // create a new array to hold the results
//   const result = [];
//   for (let i = 0; i < array.length; i++) {
//     result.push(callback(array[i], i, array));
//   }
//   return result;
// }

// console.log(map([1, 2, 3], x => x * 2)); // [2, 4, 6]

const maketea = (typeofTea) => `making ${typeofTea}`;
let teaOrder = maketea("greentea");
console.log(teaOrder);


function add(a, b) {
  return `Total= ${a + b}`;
}
console.log(add(5, 3));