let myMap = new Map();

myMap.set("name", "Rajesh");
myMap.set("age", 32);
myMap.set("isAlcoholic", true);

console.log(myMap);
// Map(3) { 'name' => 'Rajesh', 'age' => 32, 'isAlcoholic' => true }

for (const val of myMap.values()) {
  console.log(val);
}
/*
Rajesh
32
true
*/

for (const key of myMap.keys()) {
  console.log(key);
}
/*
name
age
isAlcoholic
*/

const arr = Array.from(myMap);
console.log(arr);
// [ [ 'name', 'Rajesh' ], [ 'age', 32 ], [ 'isAlcoholic', true ] ]
