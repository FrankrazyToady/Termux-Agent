```javascript
function calculator(num1, num2, operation) {
  // Check if num1 and num2 are numbers
  if (typeof num1 !== 'number' || typeof num2 !== 'number') {
    return "Error: Both inputs must be numbers.";
  }
  
  switch(operation) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      if (num2 === 0) {
        return "Error: Division by zero is not allowed.";
      }
      return num1 / num2;
    default:
      return "Error: Invalid operation. Use +, -, *, or /.";
  }
}
```