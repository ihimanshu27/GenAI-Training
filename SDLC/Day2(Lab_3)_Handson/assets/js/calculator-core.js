/*
  Reusable calculator core.
  - Works in browser via window.CalculatorCore
  - Works in Node tests via module.exports
*/
(function (globalScope) {
  function add(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }

  function multiply(a, b) {
    return a * b;
  }

  function divide(a, b) {
    return b === 0 ? "Error" : a / b;
  }

  function roundForDisplay(value) {
    return Math.round((value + Number.EPSILON) * 1e12) / 1e12;
  }

  function computeOperation(operator, left, right) {
    switch (operator) {
      case "+":
        return add(left, right);
      case "-":
        return subtract(left, right);
      case "*":
        return multiply(left, right);
      case "/":
        return divide(left, right);
      default:
        return "Error";
    }
  }

  const api = {
    add,
    subtract,
    multiply,
    divide,
    roundForDisplay,
    computeOperation,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.CalculatorCore = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
