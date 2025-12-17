let operand1 = null;
let operator = null;
let operand2 = null;
const buttons = document.querySelectorAll("button");
const displayText = document.querySelector(".display-text");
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
    };
    return result;
};

function resetCalc(result) {
  operand1 = result;
  operand2 = null;
  operator = null;
  operatorPressed = false;
};

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.id === "function" && button.classList.contains("equals")) {
            operand2 = displayText.textContent; // when equals is pressed, we know user has finished inputting the second operand
            let result = operate(Number(operand1),Number(operand2),operator);
            displayText.textContent = result;
            resetCalc(result);
        } else if (button.id === "function") {
            console.log("Does not need outputting to display!");
        } else if (button.classList.contains("operator")) {
            if (operand1 !== null && operator !== null) {
                operand2 = displayText.textContent;
                operand1 = operate(Number(operand1),Number(operand2),operator);
                displayText.textContent = operand1;
            } else {
              operand1 = displayText.textContent;
            };
            operator = button.textContent;
            operatorPressed = true;
        } else {
            if (operatorPressed === true) {
                displayText.textContent = ""; // if an operator is currently on the display, clear the display ready for the new number
                operatorPressed = false;
            };
            displayText.textContent += button.textContent;
        };
    });
});