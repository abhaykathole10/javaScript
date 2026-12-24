const arr = new Array(5);

// PUSH -> <5 empty items> remains as it is and new gets added at the end
arr.push("A");
arr.push("B");
arr.push("C");
arr.push("D");
arr.push("E");

console.log("arr: ", arr);
// [ <5 empty items>, 'A', 'B', 'C', 'D', 'E' ]

// ASSIGN
arr[0] = "assign";
console.log("arr: ", arr);
// [ 'X', <4 empty items>, 'A', 'B', 'C', 'D', 'E' ]

// POP
arr.pop();
console.log("arr: ", arr);
// [ 'X', <4 empty items>, 'A', 'B', 'C', 'D' ]

// UNSHIFT - Adds to the beginning
arr.unshift("unshift1", "unshift2");
console.log("arr: ", arr);

// SHIFT - Removes the first element
arr.shift();
console.log("arr: ", arr);
// [ 'unshift2', 'assign', <4 empty items>, 'A', 'B', 'C', 'D' ]

// SPLICE - Removed x element from start
arr.splice(2, 4);
console.log("arr: ", arr);
// [ 'unshift2', 'assign', 'A', 'B', 'C', 'D' ]

// SORT - sorts the array elements lexicographically
arr.sort();
console.log("arr: ", arr);
// [ 'A', 'B', 'C', 'D', 'assign', 'unshift2' ]

// REVERSE - reverses the order of the array
arr.reverse();
console.log("arr: ", arr);
// [ 'unshift2', 'assign', 'D', 'C', 'B', 'A' ]

// FILL - fills specified number of elements with a value(start, end)
arr.fill("fill", 2, 4);
console.log("arr: ", arr);

// COPYWITHIN - copies specified array elements to another position(target, start, end)
arr.copyWithin(3, 0, 1);
console.log("arr: ", arr);
