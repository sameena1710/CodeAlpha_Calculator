
const result = document.getElementById("result");
const previousDisplay = document.getElementById("previousDisplay");

const buttons = document.querySelectorAll(".buttons button");

let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldReset = false;

function updateDisplay() {
    result.value = currentInput;
}

function calculate() {
    const first = Number(previousInput);
    const second = Number(currentInput);

    let answer;

    switch (operator) {
        case "+":
            answer = first + second;
            break;

        case "-":
            answer = first - second;
            break;

        case "*":
            answer = first * second;
            break;

        case "/":
            if (second === 0) {
                currentInput = "Cannot divide by 0";
                previousDisplay.textContent = "";
                operator = "";
                previousInput = "";
                shouldReset = true;
                updateDisplay();
                return;
            }
            answer = first / second;
            break;

        case "%":
            answer = first % second;
            break;

        default:
            return;
    }

    answer = Number(answer.toPrecision(12));

    previousDisplay.textContent =
        previousInput + " " + operator + " " + currentInput + " =";

    currentInput = String(answer);
    operator = "";
    previousInput = "";
    shouldReset = true;

    updateDisplay();
}

function handleButton(button) {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
        currentInput = "0";
        previousInput = "";
        operator = "";
        previousDisplay.textContent = "";
        shouldReset = false;
        updateDisplay();
        return;
    }

    if (action === "delete") {
        if (shouldReset) {
            currentInput = "0";
            shouldReset = false;
        } else if (currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);
        } else {
            currentInput = "0";
        }

        updateDisplay();
        return;
    }

    if (action === "calculate") {
        if (operator !== "") {
            calculate();
        }
        return;
    }

    if (["+", "-", "*", "/", "%"].includes(value)) {
        if (currentInput === "Cannot divide by 0") {
            return;
        }

        if (operator !== "" && !shouldReset) {
            calculate();
        }

        previousInput = currentInput;
        operator = value;
        previousDisplay.textContent = previousInput + " " + operator;
        shouldReset = true;
        return;
    }

    if (value === ".") {
        if (shouldReset) {
            currentInput = "0";
            shouldReset = false;
        }

        if (!currentInput.includes(".")) {
            currentInput += ".";
        }

        updateDisplay();
        return;
    }

    if (value !== undefined) {
        if (currentInput === "Cannot divide by 0" || shouldReset) {
            currentInput = value;
            shouldReset = false;
        } else if (currentInput === "0") {
            currentInput = value;
        } else if (currentInput.length < 15) {
            currentInput += value;
        }

        updateDisplay();
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleButton(button);
    });
});

updateDisplay();
