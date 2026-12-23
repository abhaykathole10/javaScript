const mySet = new Set();

mySet.add("ab");
mySet.add(32);
mySet.add(true);
// Set(3) { 'ab', 32, true }

mySet.delete(32);
console.log(mySet);
// Set(2) { 'ab', true }

mySet.add("ab"); // Doesn't get added as "ab" already exists

for (const val in mySet) {
  console.log(val);
}

// ARRAY.FROM METHOD
const arr = Array.from(mySet);
console.log(arr);
// [ 'ab', true ]

const arr2 = ["fa", 2, true, ...mySet]; // We can use spread operator with Sets as well
console.log(arr2);
// [ 'fa', 2, true, 'ab', true ]
