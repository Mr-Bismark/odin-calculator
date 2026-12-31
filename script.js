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
  return a / b;
}

let val1 = 10;
let operator = "/";
let val2 = 20;

function operate(val1, operator, val2) {
  switch (operator) {
    case "+":
      return add(val1, val2);
      break;
    case "-":
      return subtract(val1, val2);
      break;
    case "/":
      return divide(val1, val2);
      break;
    case "*":
      return multiply(val1, val2);
      break;
  }
}

alert(operate(val1, operator, val2));
