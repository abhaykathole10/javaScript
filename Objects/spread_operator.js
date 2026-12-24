const obj1 = {
  name: "Abhay",
  age: 26,
  hobbies: ["coding", "football", "guitar"],
};

const obj2 = {
  work: function () {
    console.log("Software Engineer");
  },
  doesSmoke: false,
};

const obj3 = { ...obj1, ...obj2 };

console.log(obj3);
/* 
{
  name: 'Abhay',
  age: 26,
  hobbies: [ 'coding', 'football', 'guitar' ],
  work: [Function: work],
  doesSmoke: false
}
*/
