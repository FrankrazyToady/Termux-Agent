// Simple calculator logic
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
let currentInput = '';
let previousInput = '';
let operation = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.key;
    if (key >= '0' && key <= '9' || key === '.') {
      currentInput += key;
      display.value = currentInput;
    } else if (key === 'clear') {
      currentInput = '';
      previousInput = '';
      operation = '';
      display.value = '';
    } else if (key === 'Enter') {
      const result = calculate(previousInput, currentInput, operation);
      display.value = result;
      currentInput = result;
      previousInput = '';
      operation = '';
    } else {
      if (previousInput === '') {
        previousInput = currentInput;
        operation = key;
        currentInput = '';
      } else if (operation) {
        const result = calculate(previousInput, currentInput, operation);
        currentInput = result;
        operation = key;
        previousInput = currentInput;
        currentInput = '';
      }
    }
  });
});

function calculate(a, b, op) {
  const numA = parseFloat(a);
  const numB = parseFloat(b);
  switch (op) {
    case 'add': return (numA + numB).toString();
    case 'subtract': return (numA - numB).toString();
    case 'multiply': return (numA * numB).toString();
    case 'divide': return numB !== 0 ? (numA / numB).toString() : 'Error';
    default: return '';
  }
}