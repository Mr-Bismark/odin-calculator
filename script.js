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

let expression = [null, "", null];
let calculation = new Object();
function calculate() {
  calculation.val1 = expression[0];
  calculation.operator = expression[1];
  calculation.val2 = expression[2];
  function operate() {
    switch (calculation.operator) {
      case "+":
        calculation.ans = add(calculation.val1, calculation.val2);
        break;
      case "-":
        calculation.ans = subtract(calculation.val1, calculation.val2);
        break;
      case "/":
        calculation.ans = divide(calculation.val1, calculation.val2);
        break;
      case "*":
        calculation.ans = multiply(calculation.val1, calculation.val2);
        break;
    }
  }
  operate();
  if (calculation.ans || calculation.ans == 0) {
    showAnswer(calculation.ans);
  }

  updateState("calculate");
}

// Global variables for operands
let val1 = "";
let val2 = "";
let opPresent = false;

function getInput(val) {
  if ((typeof val == "number" || val == ".") && !opPresent) {
    val1 += val.toString();
    expression[0] = Number(val1);
  } else if ((typeof val == "number" || typeof val == "string") && opPresent) {
    if (typeof val == "string" && val != "." && expression[2] != null) {
      calculate();
      calculation.operator = val;
      expression[1] = val;
      opPresent = true;
    } else {
      if (typeof val == "number" || val == 0 || val == ".") {
        val2 += val.toString();
        expression[2] = Number(val2);
      } else {
        expression[1] = val;
      }
    }
  } else if (!expression[1] && typeof val == "string" && val != ".") {
    expression[1] = val;
    opPresent = true;
  }
  updateDisplay();
}

function updateDisplay() {
  let val = "";
  val += val1 + expression[1] + val2;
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
  updateState("clear");
}

function backspace() {
  updateState("backspace");
  updateDisplay();
}

function updateState(operation) {
  let action = operation;
  switch (action) {
    case "clear":
      screen.textContent = ``;
      expression = [null, "", null];
      val1 = "";
      val2 = "";
      calculation = new Object();
      opPresent = false;
      break;
    case "backspace":
      if (expression[2] || expression[2] == 0) {
        if (isNaN(expression[2]) || expression[2] == Infinity) {
          expression[2] = null;
        } else {
          let op2 = expression[2].toString();
          op2 = op2.slice(0, -1);
          if (Number(op2) == 0) {
            expression[2] = null;
            calculation.val2 = null;
            val2 = "";
          } else {
            expression[2] = Number(op2);
            calculation.val2 = Number(op2);
            val2 = op2.toString();
          }
        }
      } else if (expression[1]) {
        expression[1] = "";
        calculation.operator = "";
        opPresent = false;
      } else if (expression[0] || expression[0] == 0) {
        if (isNaN(expression[0]) || expression[0] == Infinity) {
          expression[0] = null;
        } else {
          let op1 = expression[0].toString();
          op1 = op1.slice(0, -1);
          if (Number(op1) == 0) {
            expression[0] = null;
            calculation.val1 = null;
            val1 = "";
          } else {
            expression[0] = Number(op1);
            calculation.val1 = Number(op1);
            val1 = op1.toString();
          }
        }
      }
      break;
    case "calculate":
      let v1 = calculation.ans;
      calculation.val1 = v1;
      calculation.operator = "";
      calculation.val2 = null;
      expression = [v1, "", null];
      val1 = v1.toString();
      val2 = "";
      opPresent = false;
      break;
  }
}
