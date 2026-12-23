// (behind the scenes) var globalV = undefined;
// (behind the scenes) var blockV = undefined;

console.log("accessing global-level V before initialization: " + globalV); // prints undefined

var globalV = "global v";

{
  console.log(
    "accessing block-level V before global initialization: " + blockV,
  );

  var blockV = "block v";
}

function funV() {
  // (behind the scenes) var functionLevelV = undefined;
  console.log(
    "accessing function-level V before initilization: " + functionLevelV,
  );

  var functionLevelV = "function v";
}

funV();

/**
 * Global and Block level var is hoisted at Global scope
 * Function level var is hoisted at Function scope
 * var variable is initialized with undefined
 * var variable can be accessed before initialization
 * var variable can be redeclared and reassigned
 */
