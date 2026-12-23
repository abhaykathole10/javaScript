// STRING COERCION
// '+' coerces a non-string value into a string

console.log(5 + "5"); //  prints "55"
console.log(false + "5"); //  prints "false5"

console.log([1, 2] + "5"); //  prints "1,25"

console.log(null + "5"); //  prints "null5"
console.log(undefined + "5"); //  prints "undefined5"
console.log(NaN + "5"); //  prints "NaN5"

// NUMBER COERCION
// -, *, /, % coerces a non-string value into a number

console.log("5" - 5); //  prints 0
console.log("5" - "5"); //  prints 0
console.log("5" * 5); //  prints 25
console.log("5" / 5); //  prints 1
console.log("5" % 5); //  prints 0

console.log(5 - false); //  prints 5
console.log(5 + true); //  prints 6

console.log(null * 5); //  prints 0 -> null is coerced to 0 and multiplied
console.log(undefined * 5); //  prints NaN -> undefined is coerced to NaN and multiplied
console.log(NaN * 5); //  prints NaN -> NaN is coerced to NaN and multiplied

// BOOLEAN COERCION
if ("" == false) {
  console.log("abhay"); // ✅ prints "abhay"
}

if (undefined == null) {
  console.log("kathole"); // ✅ prints "kathole"
}

// EXPLICIT COERCION - String, Number, Boolean

let x = 3;
let y = String(x);

console.log(typeof x); // ✅ prints "number"
console.log(typeof y); // ✅ prints "string"

y = Number(y);

console.log(typeof y); // ✅ prints "number"

y = Boolean(y);

console.log(typeof y); // ✅ prints "boolean"

const a = "abhay";
const b = 5;

console.log(a * b); // prints NaN -> string is coerced to NaN and multiplied with number
