let obj = {
  name: "Abhay",
  age: 26,
  hobbies: ["coding", "football", "guitar"],
};

console.log(obj);
// { name: 'Abhay', age: 26, hobbies: [ 'coding', 'football', 'guitar' ] }

obj["name"] = "Abhay Kathole";
obj.age = 27;
console.log(obj);
/*
{
  name: 'Abhay Kathole',
  age: 27,
  hobbies: [ 'coding', 'football', 'guitar' ]
}
*/

console.log(Object.values(obj));
// [ 'Abhay Kathole', 27, [ 'coding', 'football', 'guitar' ] ]

console.log(Object.keys(obj));
// [ 'name', 'age', 'hobbies' ]

for (let key in obj) {
  console.log(key);
}
/*
name
age
hobbies
*/
