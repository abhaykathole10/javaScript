var v = "global v";

{
  console.log("\nprint v: " + v); // ✅ prints "global v"

  var v = "block v"; // this v is a separate variable from global v, it is block scoped, Hoisting -> undefined
}

let a = "abhay";

{
  let a = "alex";
  console.log("\nprint a: " + a); // ✅ prints "alex"
}

let b = "bella";

{
  // console.log("\nprint b: " + b); // ✅ prints "bella"

  let b = "bala"; // this b is a separate variable from global b, it is block scoped, Hoisting -> TDZ -> ReferenceError

  console.log("\nprint b: " + b);
}

/**
 * Variable shadowing is when a varaible declared in inner scope has same name as outer scope variable.
 * In this case, inner scope variable shadows outer scope variable.
 */
