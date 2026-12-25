console.log("A");

setTimeout(() => {
  console.log("B");
}, 3000);

console.log("C");

// A
// C
// B

/*
After the timer completes, its callback gets an opportunity to execute through the event loop.

What happens internally?
    1. JavaScript executes console.log("A").
    2. setTimeout() registers a timer with the browser's runtime environment.
    3. JavaScript continues and executes console.log("C").
    4. Once the timer completes, its callback is queued for execution.
    5. The event loop allows the callback to execute when the call stack is available.
*/
