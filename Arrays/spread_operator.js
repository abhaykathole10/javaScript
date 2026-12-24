let arrA = [1, 2, 3, 4, 5];

let arrB = [...arrA, 6, 7, 8, 9, 10];
console.log(arrB);
// [ 6, 7, 8, 9, 10 ]

let arrC = [...arrA, ...arrB];
console.log(arrC);
// [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]

let [x, ...y] = [1, 2, 3, 4, 5];
console.log(x, y);
// 1 [ 2, 3, 4, 5 ]
