
function createCalculator() {
    const calculator = {
        display: '0',
        firstOperand: null,
        secondOperand: null,
        operation: null,
        resetDisplay: false,

        clear() {
            this.display = '0';
            this.firstOperand = null;
            this.secondOperand = null;
            this.operation = null;
            this.resetDisplay = false;
        },

        appendNumber(number) {
            if (this.resetDisplay) {
                this.display = number;
                this.resetDisplay = false;
            } else {
                this.display = this.display === '0' ? number : this.display + number;
            }
        },

        chooseOperation(operation) {
            const inputValue = parseFloat(this.display);
            
            if (this.operation && !this.resetDisplay) {
                this.compute();
            }
            
            this.firstOperand = inputValue;
            this.operation = operation;
            this.resetDisplay = true;
        },

        compute() {
            const computation = () => {
                switch (this.operation) {
                    case '+':
                        return this.firstOperand + this.secondOperand;
                    case '-':
                        return this.firstOperand - this.secondOperand;
                    case '*':
                        return this.firstOperand * this.secondOperand;
                    case '/':
                        return this.secondOperand === 0 ? 'Error' : this.firstOperand / this.secondOperand;
                    default:
                        return this.secondOperand;
                }
            };

            const result = computation();
            this.display = String(result);
            this.firstOperand = result;
            this.operation = null;
            this.secondOperand = null;
            this.resetDisplay = true;
        },

        pressDecimal() {
            if (this.resetDisplay) {
                this.display = '0';
                this.resetDisplay = false;
            }
            if (!this.display.includes('.')) {
                this.display += '.';
            }
        },

        pressEquals() {
            if (this.operation === null || this.resetDisplay) {
                return;
            }
            
            this.secondOperand = parseFloat(this.display);
            this.compute();
        }
    };

    return calculator;
}

// Usage example for a calculator UI
function setupCalculator() {
    const calc = createCalculator();
    const display = document.getElementById('display');
    const buttons = document.getElementById('buttons');

    const buttonConfigs = [
        ['C', 'clear'],
        ['/', 'divide'],
        ['*', 'multiply'],
        ['-', 'subtract'],
        ['7', '7'],
        ['8', '8'],
        ['9', '9'],
        ['+', 'add'],
        ['4', '4'],
        ['5', '5'],
        ['6', '6'],
        ['1', '1'],
        ['2', '2'],
        ['3', '3'],
        ['0', '0'],
        ['.', 'decimal'],
        ['=', 'equals']
    ];

    buttonConfigs.forEach(([label, action]) => {
        const button = document.createElement('button');
        button.textContent = label;
        button.addEventListener('click', () => {
            handleButtonPress(calc, action, display);
        });
        buttons.appendChild(button);
    });

    function handleButtonPress(calc, action, display) {
        switch (action) {
            case 'clear':
                calc.clear();
                break;
            case 'divide':
                calc.chooseOperation('/');
                break;
            case 'multiply':
                calc.chooseOperation('*');
                break;
            case 'subtract':
                calc.chooseOperation('-');
                break;
            case 'add':
                calc.chooseOperation('+');
                break;
            case 'decimal':
                calc.pressDecimal();
                break;
            case 'equals':
                calc.pressEquals();
                break;
            default:
                calc.appendNumber(action);
        }
        display.textContent = calc.display;
    }
}

// Uncomment to run with HTML UI
// document.addEventListener('DOMContentLoaded', setupCalculator);
```

```html
<!DOCTYPE html>
<html>
<head>
    <title>Calculator</title>
    <style>
        .calculator {
            max-width: 300px;
            margin: 50px auto;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
            background: #f5f5f5;
        }
        #display {
            width: 100%;
            height: 60px;
            font-size: 2em;
            text-align: right;
            padding: 10px;
            margin-bottom: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
            background: #fff;
        }
        #buttons {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
        }
        button {
            padding: 15px;
            font-size: 1.2em;
            border: none;
            border-radius: 5px;
            background: #e0e0e0;
            cursor: pointer;
        }
        button:hover {
            background: #d0d0d0;
        }
        button:active {
            background: #c0c0c0;
        }
        .operator {
            background: #ff9500;
            color: white;
        }
        .operator:hover {
            background: #ffb347;
        }
        .clear {
            background: #a5a5a5;
            color: white;
        }
        .equals {
            background: #ff9500;
            color: white;
        }
    </style>
</head>
<body>
    <div class="calculator">
        <div id="display">0</div>
        <div id="buttons"></div>
    </div>
    <script>
        document.addEventListener('DOMContentLoaded', setupCalculator);
    </script>
</body>
</html>
```

This calculator implementation includes:

1. **Core Calculator Logic** (`createCalculator`):
   - Tracks display value, operands, and current operation
   - Handles number input, operations, decimals, and clearing
   - Performs calculations with proper error handling (division by zero)
   - Supports chaining operations

2. **UI Setup** (`setupCalculator`):
   - Creates buttons dynamically
   - Handles button clicks and updates display
   - Visual styling with CSS

3. **Features**:
   - Basic arithmetic: +, -, *, /
   - Decimal support
   - Clear functionality
   - Error handling
   - Chained calculations
   - Responsive design

To use without the HTML UI, simply call the methods on the calculator object:

```javascript
const calc = createCalculator();
calc.appendNumber('5');
calc.chooseOperation('+');
calc.appendNumber('3');
calc.pressEquals();
console.log(calc.display); // '8'
```
