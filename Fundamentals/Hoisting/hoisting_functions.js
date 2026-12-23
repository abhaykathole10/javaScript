// (behind the scenes): function sayHello() is hoisted at the top of the global(script) scope
sayHello();

function sayHello() {
  console.log("Hello");
}

/**
 * Function Declaration is hoisted at the top of the scope
 * Function Declaration can be called before initialization
 */

// (behind the scenes): sayHowAreYou is hoisted at the top of the scope and is initialized with "undefined"
//sayHowAreYou(); throws TypeError: sayHowAreYou is not a function

var sayHowAreYou = function () {
  console.log("How are you?");
};

/**
 * var function expression has undefined value at the time of hoisting
 * var function expression throws TypeError
 */

// (behind the scenes): sayBye is hoisted at the top of the scope and enter TDZ
// sayBye(); throws ReferenceError: Cannot access 'sayBye' before initialization

let sayBye = function () {
  console.log("Bye");
};

/**
 * let function expression stays in TDZ until initialization
 * let function expression throws ReferenceError
 */

/**
 * Function Expression is hoisted at the top of the scope with just variable name
 * Function Expression cannot be called before initialization
 */
