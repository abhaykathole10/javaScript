const arr1 = [1, 2, 3, 4];
const arr2 = [5, 6, 7, 8];

// CONCAT - returns new array combining the 2 source array w/o modifying them
const arr3 = arr1.concat(arr2);
console.log(arr3);
// [ 1, 2, 3, 4, 5, 6, 7, 8 ]

// SLICE - returns a copy of section of array(start, end)
const slicedArr = arr3.slice(2, 5);
console.log(slicedArr);
// [ 3, 4, 5 ]

arr3.push([91, 92, 93]);
console.log(arr3);
// [ 1, 2, 3, 4, 5, 6, 7, 8, [ 91, 92, 93 ] ]

// FLAT - return new array with specified sub-array concatenated
const flatOneSubArray = arr3.flat(1);
console.log(flatOneSubArray);
// [ 1, 2, 3,  4,  5, 6, 7, 8, 91, 92, 93 ]

/*
const str = "My name is Abhay";
const str2 = "My age is 26";

const arrStr = [str, str2];
console.log(arrStr);
// [ 'My name is Abhay', 'My age is 26' ]

const newArrStr = [];

const arrNew = arrStr.forEach((ele) => {
  newArrStr.push(ele.split());
});

console.log(newArrStr);
// [ [ 'My name is Abhay' ], [ 'My age is 26' ] ]

const newArrStrFlat = newArrStr.flat(1);
console.log(newArrStrFlat);
// [ 'My name is Abhay', 'My age is 26' ]

*/

// FLATMAP - Is it basically { .map() + flat(1) }
const arrStr = ["My name is Abhay", "My age is 26"];

const arrStrFlatMapped = arrStr.flatMap((ele) => ele.split(" "));
console.log(arrStrFlatMapped);
// [ 'My', 'name', 'is', 'Abhay', 'My', 'age', 'is', '26' ]

// TOSORTED - returns new sorted array w/o modifying existing
const arrUnsorted = [2, 45, 67, 31, 26, 3, 53, 89];

const arrSorted = arrUnsorted.toSorted();
console.log(arrSorted);
// [ 2, 26,  3, 31, 45, 53, 67, 89 ]

// TOREVERSED
// TOSPLICED

// WITH - returns a new array with the update in the source array(place, change)
const srcArr = [1, 2, 33, 4, 5];

const withArray = srcArr.with(2, 3);
console.log(withArray);
// [ 1, 2, 3, 4, 5 ]
