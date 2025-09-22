let currentInput = '';
let operator = '';
let previousInput = '';

function add(number) {
  currentInput += number;
  document.getElementById('display').value = currentInput;
}

function set(op) {
  operator = op;
  previousInput = currentInput;
  currentInput = '';
}

function calculate() {
  let result;
  if (operator === '+') {
    result = parseFloat(previousInput) + parseFloat(currentInput);
  } else if (operator === '-') {
    result = parseFloat(previousInput) - parseFloat(currentInput);
  } else if (operator === '*') {
    result = parseFloat(previousInput) * parseFloat(currentInput);
  } else if (operator === '/') {
    result = parseFloat(previousInput) / parseFloat(currentInput);
  }
  document.getElementById('display').value = result;
  currentInput = result.toString();
  operator = '';
    }

function clear() {
  currentInput = '';
  previousInput = '';
  operator = '';
  document.getElementById('display').value = ''; // Clear the display
}