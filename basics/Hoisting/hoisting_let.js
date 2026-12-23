// (behind the scenes): let globalL; // Temporal Dead Zone(TDZ) starts

console.log("accessing global-lvel L before initialization: " + globalL); // throws ReferenceError: Cannot access 'globalL' before initialization

let globalL = "global let"; // TDZ ends

{
  // (behind the scenes): let blockL; // block level TDZ starts
  console.log(
    "accessing block-level L before global initialization: " + blockL,
  ); // throws ReferenceError: Cannot access 'blockL' before initialization

  let blockL = "block let"; // block level TDZ ends
}

function funL() {
  // (behind the scenes): let functionLevelL; // function level TDZ starts
  console.log(
    "accessing function-level L before initilization: " + functionLevelL,
  ); // throws ReferenceError: Cannot access 'functionLevelL' before initialization

  let functionLevelL = "function let"; // function level TDZ ends
}

funL();

/**
 * Global let hoisted at the top of the global(script) scope
 * Block level let hoisted at the top of the block scope
 * Function level let hoisted at the top of the function scope
 * let variable is not initialized with undefined
 * let variable cannot be accessed before initialization (TDZ)
 * let variable cannot be redeclared but can be reassigned
 */
