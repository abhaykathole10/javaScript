const arr = [1, 2, 3, 4, true, "abhay"];
console.log(arr);
// [ 1, 2, 3, 4, true, 'abhay' ]

const dynamic_size_array = new Array(5);
console.log(dynamic_size_array);
// [ <5 empty items> ]

const individual_letters_array = Array.from("abhay");
console.log(individual_letters_array);
// [ 'a', 'b', 'h', 'a', 'y' ]

individual_letters_array[0] = "x";
console.log(individual_letters_array);
// [ 'x', 'b', 'h', 'a', 'y' ]

individual_letters_array[individual_letters_array.length + 5] = "Far";
console.log(individual_letters_array);
// [ 'x', 'b', 'h', 'a', 'y', <5 empty items>, 'Far' ]

const myArray = arr; // myArray is now referencing to arr
console.log(myArray); // any changes made to arr will show-up for myArray
// [ 1, 2, 3, 4, true, 'abhay' ]

arr.pop(); // Deletes the last place
console.log(myArray);
//[ 1, 2, 3, 4, true ]

arr.push("xyz"); // Adds to the last place
console.log(myArray);
// [ 1, 2, 3, 4, true, 'xyz' ]

arr.shift(); // Removes first element
console.log(myArray);
// [ 2, 3, 4, true, 'xyz' ]

arr.unshift(4);
console.log(myArray);
// [ 4, 2, 3, 4, true, 'xyz' ]

console.log(arr.indexOf(4));
// returns first occurrence index of 4: 0
console.log(arr.lastIndexOf(4));
// returns last occurrence of 4: 3

console.log(arr.includes("xyz"));
// true
