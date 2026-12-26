Promise.resolve().then(() => {
  console.log(1);
});

setTimeout(() => {
  console.log(2);
}, 10);

queueMicrotask(() => {
  console.log(3);
  queueMicrotask(() => {
    console.log(4);
  });
});

console.log(5);

// 5 1 3 4 2

/**
 * Promise gets registered into WEB APIs but handler imm. pushed to MICROTASK QUEUE
 * setTimeout gets registered into the WEB APIs, in bg browser starts a timer
 * queueMicrotask gets registered directly into MICROTASK QUEUE
 * synchronous console.log() gets executed => 5
 * now the 10 ms timer has finished
 * callback from setTimeout is pushed to TASK QUEUE as it was a callback based API
 * REMEMBER:
 *      callback based API: pushed to TASK QUQUE
 *      promise based API: pushed to MICROTASK QUEUE
 * script is done and call stack is empty
 * now EVENT LOOP starts checking in the MICROTASK QUEUE first
 * it picks the promises' console.log(1) => 1
 * then EVENT LOOP continues checking in the MICROTASK QUEUE
 * it picks queueMicrotask and executes it, console.log(3) => 3
 * then there's another queueMicrotask under it and it imm. gets pushed to MICROTASK QUEUE
 * then EVENT LOOP stills stays there and pushed that 2nd queue microtask to call stack
 * console.log(4) => 4 get executed
 * now that nothing is left in the MICROTASK QUEUE
 * EVENT LOOP finally starts looking into TASK QUEUE and console => 2
 *
 * so final sequence => 5 1 3 4 2
 */
