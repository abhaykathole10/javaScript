var globalV = "global v";

{
  console.log("\naccessing global var in block: " + globalV); // ✅

  var blockV = "block v"; // block scoped var can be accessed outside block
}

console.log("accessing block var globally: " + blockV); // ✅

function functionV() {
  console.log("accessing global var in function: " + globalV); // ✅ global scoped var can be accessed inside function
  console.log("accessing block var in function: " + blockV); // ✅ block scoped var can be accessed inside function

  var functionLevelV = "function v";
}

// console.log(functionLevelV); ❌ ReferenceError: functionLevelV is not defined

functionV();

/* 
    1. var respects function scope and global scope
    2. let/const respects block scope, function scope and global scope
*/
