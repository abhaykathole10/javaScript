var x = 1;

x = 2; // reassigning
console.log(x); // ✅ prints 2

var x = "a"; // redeclaring
console.log(x); // ✅ prints "a"

/**
 * We CAN REASSIGN var variable (x=2)
 * We CAN REDECLARE var variable
 */

let y = 10;

y = "ten"; // reassigning
console.log(y); // ✅ prints "ten"

// let y = "a";
// console.log(y); // ❌ throws Identifier 'y' has already been declared

/**
 * We CAN REASSIGN let variable (y=20)
 * We CANNOT REDECLARE let variable
 */

const z = 100;

// z = 21; -> throws TypeError: Assignment to constant variable
console.log(z);

/**
 * We CANNOT REASSIGN const variable (z=21)
 * We CANNOT REDECLARE const variable
 */
