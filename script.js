let operand1 = null;
let operator = null;
let operand2 = null;
const buttons = document.querySelectorAll("button");
const displayText = document.querySelector(".display-text");
let currentDisplay = displayText.textContent;
let operatorPressed = false;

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
        case "add":
            result = add(operand1,operand2);
            break;
        case "subtract":
            result = subtract(operand1,operand2);
            break;
        case "multiply":
            result = multiply(operand1,operand2);
            break;
        case "divide":
            try {
                result = divide(operand1,operand2);
            } catch(e) {
                console.error(e);
            }
            break;
        default:
            console.error("Unknown operator: result is null.");
    };
    return result;
};

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.id === "function") {
            console.log("Does not need outputting to display!");
        } else if (button.classList.contains("operator")) {
            currentDisplay = button.textContent;
            displayText.textContent = currentDisplay;
            operatorPressed = true; // show the operator on display once pressed
        } else {
            if (operatorPressed === true) {
                currentDisplay = ""; // if an operator is currently on the display, clear the display ready for the new number
                operatorPressed = false;
            };
            currentDisplay += button.textContent;
            displayText.textContent = currentDisplay;
        };
    });
});