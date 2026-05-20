// Reference solution for buggy.js — try the bugs yourself first!

function average(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

function greet(name) {
  return "Hello, " + name + "!";
}

function isEven(n) {
  if (n % 2 === 0) {
    return true;
  }
  return false;
}

console.log("average([1, 2, 3, 4]) =", average([1, 2, 3, 4]));
console.log("greet('Hardik') =", greet("Hardik"));
console.log("isEven(4) =", isEven(4));
