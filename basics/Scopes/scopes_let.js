let globalL = "global l";

{
  console.log("\naccessing global let in block: " + globalL); // ✅ global scoped let can be accessed inside block

  let blockL = "block l";
}

// console.log("accessing block let globally: " + blockL); ❌ ReferenceError: blockL is not defined

function functionL() {
  console.log("accessing global let in function: " + globalL); // ✅ global scoped let can be accessed inside function

  let functionLevelL = "function l";
}

// console.log("accessing function level let globally: " + functionLevelL); ❌ ReferenceError: functionLevelL is not defined

functionL();
