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

// function operate(val1, operator, val2) {
//   switch (operator) {
//     case "+":
//       return add(val1, val2);
//       break;
//     case "-":
//       return subtract(val1, val2);
//       break;
//     case "/":
//       return divide(val1, val2);
//       break;
//     case "*":
//       return multiply(val1, val2);
//       break;
//   }
// }

let expression = [null, "", null];
function evaluate(expression) {
  const calculation = {
    val1: expression[0],
    operator: expression[1],
    val2: expression[2],

    operate() {
      switch (this.operator) {
        case "+":
          this.ans = add(this.val1, this.val2);
          break;
        case "-":
          this.ans = subtract(this.val1, this.val2);
          break;
        case "/":
          this.ans = divide(this.val1, this.val2);
          break;
        case "*":
          this.ans = multiply(this.val1, this.val2);
          break;
        default:
          this.ans = 0;
          break;
      }
    },
  };
  calculation.operate();
  return calculation.ans;
}
