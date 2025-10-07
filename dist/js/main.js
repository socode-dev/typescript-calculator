let inputField = document.querySelector("#input");
const buttons = document.querySelectorAll("button");
let operand1 = "";
let operand2 = "";
let operator = "";
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const buttonText = button.textContent;
        if (buttonText === "AC") {
            inputField.value = "";
            operand1 = "";
            operand2 = "";
        }
        if (buttonText === "DEL") {
            if (!inputField.value)
                return;
            const valueArr = [...inputField.value];
            valueArr.pop();
            inputField.value = valueArr.join("");
        }
        if (button.classList.contains("number")) {
            inputField.value += buttonText;
        }
        if (button.classList.contains("operator")) {
            operand1 = inputField.value;
            inputField.value = "";
            operator = buttonText;
        }
        if (button.classList.contains("sum")) {
            operand2 = inputField.value;
            const sum = getSum(operand1, operand2, operator);
            inputField.value = sum.toString();
            operand1 = inputField.value;
        }
    });
});
const getSum = (operand1, operand2, operator) => {
    switch (true) {
        case operator === "+":
            return parseFloat(operand1) + parseFloat(operand2);
            break;
        case operator === "-":
            return parseFloat(operand1) - parseFloat(operand2);
            break;
        case operator === "x":
            return parseFloat(operand1) * parseFloat(operand2);
            break;
        case operator === "÷":
            return parseFloat(operand1) / parseFloat(operand2);
            break;
        case operator === "%":
            return Math.round((parseFloat(operand2) / parseFloat(operand1)) * 100);
            break;
        default:
            return parseFloat(operand1) + parseFloat(operand2);
    }
};
export {};
//# sourceMappingURL=main.js.map