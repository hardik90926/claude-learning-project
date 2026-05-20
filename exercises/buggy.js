// EXERCISE: This file has 3 intentional bugs. Try to find them with Claude.
//
// Suggested prompt to try in Claude Code:
//   "Read exercises/buggy.js and run it with `node exercises/buggy.js`.
//    There are 3 bugs. Find each one, explain why it's wrong, then fix it."
//
// (Solution lives in exercises/fixed.js — peek only after you've tried.)

function average(numbers) {
  let sum = 0;
  // Bug #1: off-by-one — loop should run while i < numbers.length
  for (let i = 0; i <= numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

function greet(name) {
  // Bug #2: typo — `nmae` is undefined; should reference `name`
  return "Hello, " + nmae + "!";
}

function isEven(n) {
  // Bug #3: wrong operator — assignment (=) instead of comparison (===)
  if (n % 2 = 0) {
    return true;
  }
  return false;
}

console.log("average([1, 2, 3, 4]) =", average([1, 2, 3, 4]));
console.log("greet('Hardik') =", greet("Hardik"));
console.log("isEven(4) =", isEven(4));
