/*-------------------------------- Constants --------------------------------*/
const OPERATORS = ['+', '-', '*', '/'];


/*-------------------------------- Variables --------------------------------*/
let input = '';
let operator = '';
let result = null;

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const value = event.target.innerText;

    if (!isNaN(value) || value === '.') {
      input += value;
      appendToDisplay(value);
    } else if (['+', '-', '*', '/'].includes(value)) {
      if (input) {
        if (result === null) {
          result = parseFloat(input);
        } else {
          calculateResult();
        }
        operator = value;
        input = '';
        appendToDisplay(` ${value} `);
      }
    } else if (value === '=') {
      if (input && operator) {
        calculateResult();
        operator = '';
      }
    } else if (value === 'C') {
      clearAll();
    }
  });
});

/*-------------------------------- Functions --------------------------------*/
function appendToDisplay(content) {
  display.textContent += content;
}

function clearDisplay() {
  display.textContent = '';
}

function clearAll() {
  input = '';
  operator = '';
  result = null;
  clearDisplay();
}

function calculateResult() {
  const current = parseFloat(input);
  if (isNaN(current)) return;

  switch (operator) {
    case '+':
      result += current;
      break;
    case '-':
      result -= current;
      break;
    case '*':
      result *= current;
      break;
    case '/':
      result /= current;
      break;
  }

  clearDisplay();
  appendToDisplay(result);
  input = result.toString();
}
