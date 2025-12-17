let operand1 = null;
let operator = null;
let operand2 = null;
const buttons = document.querySelectorAll("button");
const displayText = document.querySelector(".display-text");
let operatorPressed = false;
let previousButton = null;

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
            } catch(e) {
                console.error(e);
            }
            break;
        default:
            console.error("Unknown operator: result is null.");
            return;
    };
    return parseFloat(result.toFixed(7));
};

function fullReset() {
    operand1 = null;
    operand2 = null;
    operator = null;
    operatorPressed = null;
    displayText.textContent = "";
    previousButton = null;
}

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

function handleOperatorChaining(button) {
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

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.id === "function" && button.classList.contains("equals")) {
            handleEquals(previousButton);
        } else if (button.classList.contains("all-clear")) {
            fullReset();
        } else if (button.id === "function") {
            console.log("Does not need outputting to display!");
        } else if (button.classList.contains("operator")) {
            handleOperatorChaining(button);
        } else {
            if (operatorPressed === true) {
                displayText.textContent = "";
                operatorPressed = false;
            };
            displayText.textContent += button.textContent;
        };
        previousButton = button;
    });
});