const screen = document.querySelector(".display");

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
function calculate() {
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
          this.ans = this.val1 != null ? this.val1 : 0;
          this.ans = this.val2 != null ? this.val2 : this.val1;
          break;
      }
    },
  };
  calculation.operate();
  showAnswer(calculation.ans);
}

function getInput(val) {
  if (!expression[0] && typeof val == "number") {
    expression[0] = val;
  } else if (!expression[2] && typeof val == "number") {
    expression[2] = val;
  }

  if (!expression[1] && typeof val == "string") {
    expression[1] = val;
  }
  updateDisplay();
}

function updateDisplay() {
  let val = "";
  for (each of expression) {
    if (each != null) {
      val += `${each} `;
    }
  }
  if (val.length > 10) {
    screen.style.fontSize = "1.5em";
  }
  screen.textContent = val;
}

function showAnswer(ans) {
  screen.textContent = ans;
  if (ans.toString().length > 10) {
    screen.style.fontSize = "1.5em";
  }
}

function clearScreen() {
  screen.textContent = ``;
  expression = [null, "", null];
}

function backspace() {
  if (expression[2]) {
    expression[2] = null;
  } else if (expression[1]) {
    expression[1] = "";
  } else if (expression[0]) {
    expression[0] = null;
  }
  updateDisplay();
}
