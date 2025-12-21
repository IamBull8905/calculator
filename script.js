let operand1 = null;
let operator = null;
let operand2 = null;
let result = null;
const buttons = document.querySelectorAll("button");
const displayText = document.querySelector(".display-text");
const decimalPoint = document.querySelector(".decimal-point");
let decimalLocked = false;
let operatorPressed = false;
let hasError = false;
let previousButton = null;
let allowedInputs = {
    "0": "Number",
    "1": "Number",
    "2": "Number",
    "3": "Number",
    "4": "Number",
    "5": "Number",
    "6": "Number",
    "7": "Number",
    "8": "Number",
    "9": "Number",
    "+": "Operator",
    "-": "Operator",
    "*": "Operator",
    "/": "Operator",
    ".": "decimal-point",
    "=": "Equals",
    "Enter": "Equals",
    "Backspace": "backspace",
    "Escape": "all-clear",
    "|": "plus-minus",
};
let allowedKeys = Object.keys(allowedInputs);

function add(num1, num2) {
    return num1 + num2;
};

function subtract(num1,num2) {
    return num1 - num2;
};

function multiply(num1,num2) {
    return num1 * num2;
};

function divide(num1,num2) {
    if (num2 === 0) {
        throw new Error("You tried. Dividing by zero is not allowed!");
    } else {
        return num1 / num2;
    };
};

function logError(e) {
    console.error(e);
    displayText.textContent = e.message;
    hasError = true;
};

function operate(operand1,operand2,operator) {
    let result = null;
    switch(operator) {
        case "+":
            result = add(operand1,operand2);
            break;
        case "-":
            result = subtract(operand1,operand2);
            break;
        case "X":
            result = multiply(operand1,operand2);
            break;
        case "/":
            try {
                result = divide(operand1,operand2);
            } catch(error) {
                logError(error);
            };
            break;
        default:
            console.error("Unknown operator: result is null.");
            return;
    };
    return parseFloat(result.toFixed(7));
};

function toggleDecimalPoint() {
    if (decimalLocked === false) {
        decimalPoint.classList.add("lock-decimal-point");
        decimalPoint.disabled = true;
        decimalLocked = true;
    } else {
        decimalPoint.classList.remove("lock-decimal-point");
        decimalPoint.disabled = false;
        decimalLocked = false;
    };
};

function fullReset() {
    operand1 = null;
    operand2 = null;
    operator = null;
    operatorPressed = false;
    displayText.textContent = "";
    previousButton = null;
    result = null;
    hasError = false;
    decimalLocked = true;
    toggleDecimalPoint();
};

function refreshCalc(result) {
  operand1 = result;
  operand2 = null;
  operator = null;
  operatorPressed = false;
};

function handleEquals(button) {
    if (button.classList.contains("operator") || button.classList.contains("function") || button.classList.contains("decimal-point")) {
        operator = null;
        return;
    };
    operand2 = displayText.textContent;
    let result = operate(Number(operand1),Number(operand2),operator);
    displayText.textContent = result;
    refreshCalc(result);
};

function handleBackspace(removedChar) {
    if (removedChar === ".") {
        toggleDecimalPoint();
    };
    displayText.textContent = displayText.textContent.slice(0,-1);
};

function handleOperatorChaining(button,previousButton,decimalLocked) {
    if (button.classList.contains("operator") && previousButton.classList.contains("operator")) {
      operator = button.textContent;
      operatorPressed = true;
      return;
    };
    if (decimalLocked === true) {
        toggleDecimalPoint();
    };
    if (operator === null) { // if we don't have an operator, the user has entered a number for the first time & we now set this as they have pressed an operator.
        operand1 = displayText.textContent; 
    } else {
        operand2 = displayText.textContent;
        operand1 = operate(Number(operand1),Number(operand2),operator); // if we do, they have entered all the required information to calculate a new result & this is now the new operand1
        displayText.textContent = operand1;
    };
    operator = button.textContent; // flags are updated to reflect an operator was pressed
    operatorPressed = true;
};

function handleNumbers(button,previousButton) {
    if (previousButton !== null && previousButton.classList.contains("equals")) {
        fullReset();
        displayText.textContent = button.textContent; // new number after an equals means full reset & update display with first number
    } else if (operatorPressed === true) {
        displayText.textContent = button.textContent; // new number after operator 
        operatorPressed = false;
    } else {
        displayText.textContent += button.textContent; // no operators/equals/functions means that the user is just trying to enter a multidigit number
    };
};

function handlePlusMinus() {
    if (isNaN(displayText.textContent)) {
        return;
    };
    let change = Number(displayText.textContent) * -1;
    displayText.textContent = change;
};

function checkExceptions(value) {
    if (value === "*") {
        value = "X";
    } else if (value === "Backspace") {
        value = "DEL";
    } else if (value === "Escape") {
        value = "AC";
    } else if (value === "|") {
        value = "+/-";
    } else if (value === "Enter") {
        value = "=";
    };
    return value;
};

function handleButtons(button) {
    if (hasError === true && !button.classList.contains("all-clear")) { 
        return;
    } else if (button.classList.contains("decimal-point")) {
        displayText.textContent += button.textContent;
        toggleDecimalPoint();
    } else if (button.id === "function" && button.classList.contains("equals")) {
        handleEquals(previousButton);
    } else if (button.classList.contains("all-clear")) {
        fullReset();
    } else if (button.classList.contains("backspace")) {
        let removedChar = displayText.textContent.slice(-1);
        handleBackspace(removedChar);
    } else if (button.classList.contains("plus-minus")) {
        handlePlusMinus();
    } else if (button.id === "function") {
        console.log("Does not need outputting to display!");
    } else if (button.classList.contains("operator")) {
        handleOperatorChaining(button,previousButton,decimalLocked);
    } else {
        handleNumbers(button,previousButton);
    };
    previousButton = button;
}

function processInput(value) {
    let button = null;
    for (const current of buttons) {
        newValue = checkExceptions(value);
        if (current.textContent === newValue) {
            button = current;
            console.log(button);
            break;
        } else {
            continue;
        };
    };
    handleButtons(button);
};


buttons.forEach((button) => {
    button.addEventListener("click", () => {
        handleButtons(button);
    });
});

document.addEventListener("keydown", (event) => {
    let valid = false;
    for (const key of allowedKeys) {
        if (key === event.key) {
            valid = true;
            if (key === "." && decimalLocked === true) {
                event.preventDefault();
                return;
            };
            processInput(key);
            break;
        } else {
            continue;
        };
    }
    if (valid === false) {
        console.log("You did not enter a valid key");
    };
});