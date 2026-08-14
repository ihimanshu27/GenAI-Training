(() => {
  "use strict";

  const ERROR_RESULT = "Error";
  const SUPPORTED_OPERATORS = new Set(["+", "-", "*", "/"]);

  const screenEl = document.getElementById("screen");
  const historyEl = document.getElementById("history");
  const keysContainer = document.querySelector(".keys");

  // Hard-stop if critical DOM nodes are missing.
  if (!screenEl || !historyEl || !keysContainer) {
    console.error("Calculator initialization failed: required DOM elements not found.");
    return;
  }

  const core = window.CalculatorCore;
  if (!core || typeof core.computeOperation !== "function") {
    console.error("Calculator initialization failed: CalculatorCore is unavailable.");
    screenEl.textContent = ERROR_RESULT;
    return;
  }

  const state = {
    current: "0",
    previous: "",
    operator: null,
    overwrite: false
  };

  function symbol(op) {
    if (op === "*") return "×";
    if (op === "/") return "÷";
    return op ?? "";
  }

  function isErrorState() {
    return state.current === ERROR_RESULT;
  }

  function resetState() {
    state.current = "0";
    state.previous = "";
    state.operator = null;
    state.overwrite = false;
  }

  function render() {
    screenEl.textContent = state.current;
    historyEl.textContent = state.operator ? `${state.previous} ${symbol(state.operator)}` : "";
  }

  function inputNumber(digit) {
    if (!/^\d$/.test(digit)) return;

    if (isErrorState() || state.overwrite) {
      state.current = digit;
      state.overwrite = false;
      return;
    }

    state.current = state.current === "0" ? digit : state.current + digit;
  }

  function inputDecimal() {
    if (isErrorState()) {
      state.current = "0.";
      state.overwrite = false;
      return;
    }

    if (state.overwrite) {
      state.current = "0.";
      state.overwrite = false;
      return;
    }

    if (!state.current.includes(".")) {
      state.current += ".";
    }
  }

  function setOperator(nextOperator) {
    if (!SUPPORTED_OPERATORS.has(nextOperator)) return;
    if (isErrorState()) return;

    if (state.operator && !state.overwrite) {
      compute();
      if (isErrorState()) return;
    }

    state.previous = state.current;
    state.operator = nextOperator;
    state.overwrite = true;
  }

  function compute() {
    if (!state.operator || state.previous === "" || isErrorState()) return;

    const left = Number(state.previous);
    const right = Number(state.current);
    const result = core.computeOperation(state.operator, left, right);
    state.current = String(result);
    state.previous = "";
    state.operator = null;
    state.overwrite = true;
  }

  function deleteLast() {
    if (state.overwrite || isErrorState()) return;
    state.current = state.current.length > 1 ? state.current.slice(0, -1) : "0";
  }

  function clearAll() {
    resetState();
  }

  const actionHandlers = {
    number: (value) => inputNumber(value),
    decimal: () => inputDecimal(),
    operator: (value) => setOperator(value),
    equals: () => compute(),
    delete: () => deleteLast(),
    clear: () => clearAll()
  };

  function safeHandleAction(action, value) {
    const handler = actionHandlers[action];
    if (!handler) return;

    try {
      handler(value);
    } catch (error) {
      console.error("Calculator action error:", error);
      state.current = ERROR_RESULT;
      state.previous = "";
      state.operator = null;
      state.overwrite = true;
    } finally {
      render();
    }
  }

  keysContainer.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    const { action, value } = btn.dataset;
    safeHandleAction(action, value);
  });

  const keyboardActionMap = {
    Enter: { action: "equals" },
    "=": { action: "equals" },
    Backspace: { action: "delete" },
    Escape: { action: "clear" },
    c: { action: "clear" },
    C: { action: "clear" },
    ".": { action: "decimal" },
    "+": { action: "operator", value: "+" },
    "-": { action: "operator", value: "-" },
    "*": { action: "operator", value: "*" },
    "/": { action: "operator", value: "/" }
  };

  document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^\d$/.test(key)) {
      safeHandleAction("number", key);
      return;
    }

    const mapped = keyboardActionMap[key];
    if (!mapped) return;

    if (key === "Enter" || key === "Backspace") {
      event.preventDefault();
    }

    safeHandleAction(mapped.action, mapped.value);
  });

  render();
})();