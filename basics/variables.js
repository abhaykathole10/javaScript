var x = 1;
x = 2;
console.log(x);

var x = "a";
console.log(x);

/**
 * We can redeclare var variable
 * We can reassign var variable (x=15)
 */

let y = 10;
y = 20;
console.log(y);

// let y = "a";
// console.log(y); // throws Identifier 'y' has already been declared

/**
 * We CANNOT redeclare let variable
 * We can reassign let variable (y=5)
 */

const z = 100;
// z = 21; -> throws TypeError: Assignment to constant variable
console.log(z);
