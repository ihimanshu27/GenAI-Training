const test = require("node:test");
const assert = require("node:assert/strict");

const {
  add,
  subtract,
  multiply,
  divide,
  roundForDisplay,
  computeOperation,
} = require("../assets/js/calculator-core.js");

test("add: sums two numbers", () => {
  assert.equal(add(12, 8), 20);
});

test("subtract: subtracts second number from first", () => {
  assert.equal(subtract(10, 3), 7);
});

test("multiply: multiplies numbers", () => {
  assert.equal(multiply(6, 7), 42);
});

test("divide: divides numbers", () => {
  assert.equal(divide(15, 3), 5);
});

test("divide: returns Error when dividing by zero", () => {
  assert.equal(divide(9, 0), "Error");
});

test("computeOperation: handles + - * / operators", () => {
  assert.equal(computeOperation("+", 2, 5), 7);
  assert.equal(computeOperation("-", 9, 4), 5);
  assert.equal(computeOperation("*", 3, 4), 12);
  assert.equal(computeOperation("/", 8, 2), 4);
});

test("computeOperation: returns Error for unknown operator", () => {
  assert.equal(computeOperation("%", 8, 2), "Error");
});

test("roundForDisplay: trims floating precision artifacts", () => {
  const raw = 0.1 + 0.2;
  assert.equal(raw === 0.3, false);
  assert.equal(roundForDisplay(raw), 0.3);
});
