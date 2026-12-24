const arr = ["1", "3", "4"];

const [x, y] = arr;
console.log(x, y);
// 1 3

const [a, ...b] = arr;
console.log(a, b);
// 1 [ '3', '4' ]
