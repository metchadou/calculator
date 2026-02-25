let firstNber = "";
let secondNber = "";
let operator = "";
let resultDisplayed = false;

const screen = document.querySelector(".screen");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalButton = document.querySelector("#equal");
const clearButton = document.querySelector("#clear");
const decimalPointButton = document.querySelector("#decimal-point");
const backspaceButton = document.querySelector("#backspace");

digitButtons.forEach(digitButton => {
    digitButton.addEventListener("click", e => {
        e.preventDefault();

        if (resultDisplayed) clearCalculator();

        if (!operator) {
            firstNber += digitButton.textContent;
            screen.textContent = `${firstNber}`;
        } else {
            secondNber += digitButton.textContent;
            screen.textContent = `${secondNber}`;
        } 

    });
});

operatorButtons.forEach(operatorButton => {
    operatorButton.addEventListener("click", e => {
        e.preventDefault();

        if (firstNber) {
            if (secondNber) {
                let result = operate(+firstNber, +secondNber, operator);

                if (result == "Error") {
                    screen.textContent = String(result);
                    resetVariables();
                    return;
                }

                result = Math.round(result * 100000) / 100000;
                firstNber = result;
                secondNber = "";
                screen.textContent = String(result);
                
            };
            operator = operatorButton.textContent;
            resultDisplayed = false;
        }
    });
});

equalButton.addEventListener("click", e => {
    e.preventDefault();

    if (firstNber && secondNber && operator) {
        let result = operate(+firstNber, +secondNber, operator);

        if (result == "Error") {
            screen.textContent = String(result);
            resetVariables();
            return;
        } 

        result = Math.round(result * 100000) / 100000;
        screen.textContent = String(result);
        firstNber = String(result);
        secondNber = "";
        operator = "";
        resultDisplayed = true;
    }
    
});

clearButton.addEventListener("click", e => {
    e.preventDefault();
    clearCalculator();

});

decimalPointButton.addEventListener("click", e => {
    e.preventDefault();

    if (!screen.textContent.includes(".") && screen.textContent != "" && screen.textContent != "Error") {
        if (!operator) {
            firstNber += "."
            screen.textContent = `${firstNber}`;
        } else {
            secondNber += ".";
            screen.textContent = `${secondNber}`;
        } 
    }
});

backspaceButton.addEventListener("click", e => {
    e.preventDefault();
    
    if (!resultDisplayed && screen.textContent != "Error") {
        if (!operator) {
            firstNber = firstNber.slice(0, -1);
        } else {
            secondNber = secondNber.slice(0, -1);
        }

        screen.textContent = screen.textContent.slice(0, -1);
    }
});

function clearCalculator() {
    screen.textContent = "";
    resetVariables();
}

function resetVariables() {
    firstNber = "";
    secondNber = "";
    operator = "";
    resultDisplayed = false;    
}

function operate(num1, num2, operator) {
    switch (operator) {
        case "+":
            return add(num1, num2);
        case "-":
            return substract(num1, num2);
        case "x":
            return multiply(num1, num2);
        case "/":
            if (num2 == 0) return "Error";
            return divide(num1, num2);
        default:
            break;
    }
}

function add(num1, num2) {
    return num1 + num2;
}

function substract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    return num1 / num2;
}