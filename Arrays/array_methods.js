let arrayA = [1, 2, 3, 4, 5];
let arrayB = [6, 7, 8, 9, 10];

// CONCAT
let arrayC = arrayB.concat(arrayA);

console.log(arrayC);
// [ 6, 7, 8, 9, 10, 1, 2, 3, 4, 5 ]

// JOIN
let str = arrayC.join("|"); // "|" -> We are using pipe delimiter to separate the elements
console.log(str);
// 6|7|8|9|10|1|2|3|4|5

// SLICE
let arrayX = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
let arraySliced = arrayX.slice(2, 5); // slice(from, to)
console.log(arraySliced);
// [ 'c', 'd', 'e' ]

// SPLICE
let arrayY = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
let arraySpliced = arrayY.splice(1, 4); // splice(starting from, delete these many elements)
console.log(arraySpliced);
// [ 'b', 'c', 'd', 'e' ]
