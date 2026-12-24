// Object destructuring in JavaScript is a syntax that lets you unpack properties from an object
// directly into standalone variables without mutating the original object

const obj = {
  name: "Abhay",
  age: 26,
  hobbies: ["coding", "football", "guitar"],
  work: function work() {
    return "work";
  },
  doesSmoke: false,
};

const { age, hobbies } = obj;
console.log(age, hobbies);
// 26 [ 'coding', 'football', 'guitar' ]

const { name: naav, doesSmoke: bidiFukyaa } = obj;
console.log(naav, bidiFukyaa);
// Abhay false
