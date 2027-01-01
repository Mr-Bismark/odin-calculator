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
  let v1 = calculation.val1;
  v1 = calculation.ans;
  let opt = calculation.operator;
  opt = "";
  let v2 = calculation.val2;
  v2 = null;
  expression = [v1, opt, v2];
  val1 = v1;
  val2 = "";
  showAnswer(calculation.ans);
}

// Global variables for operands
let val1 = "";
let val2 = "";
let opPresent = false;

function getInput(val) {
  if ((!expression[0] || typeof val == "number" || val == ".") && !opPresent) {
    val1 += val.toString();
    expression[0] = Number(val1);
  } else if (typeof val == "number" || val == ".") {
    val2 += val.toString();
    expression[2] = Number(val2);
  } else if (!expression[1] && typeof val == "string" && val != ".") {
    expression[1] = val;
    opPresent = true;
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
  if (val.length > 15) {
    screen.style.fontSize = "1.5em";
  } else {
    screen.style.fontSize = "2.5em";
  }
  screen.textContent = val;
}

function showAnswer(ans) {
  screen.textContent = ans;
  if (ans.toString().length > 15) {
    screen.style.fontSize = "1.5em";
  }
}

function clearScreen() {
  screen.textContent = ``;
  expression = [null, "", null];
  val1 = "";
  val2 = "";
  opPresent = false;
}

function backspace() {
  if (expression[2]) {
    expression[2] = null;
    val2 = "";
  } else if (expression[1]) {
    expression[1] = "";
    opPresent = false;
  } else if (expression[0]) {
    expression[0] = null;
    val1 = "";
  }
  updateDisplay();
}

// function updateState(operation){
//     switch(operation){
//         case "clear":
//             break;
//         case "backspace":
//             break;
//         case "calculate":
//             break;
//     }
//     val1 = "";
//     val2 = "";
//     opPresent = false;
//     expression = [null, "", null];
// }
