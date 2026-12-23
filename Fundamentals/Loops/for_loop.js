for (let i = 0; i < 5; i++) {
  console.log("ab");
}
/*
ab
ab
ab
ab
ab
*/

let arr = [32, 12, 45, 67, 41];

for (let val of arr) {
  console.log(val);
}
/*
32
12
45
67
41
*/

for (let [i, val] of arr.entries()) {
  console.log(i, val);
}
/*
32
12
45
67
41
*/

const array = "ABHAY";

for (let l of array) {
  console.log(l);
}
/*
A
B
H
A
Y
*/
