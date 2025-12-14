 let display = document.getElementById("display");
let currentNumber = "";
let previousNumber = "";
let operation = "";

document.querySelectorAll(".buttons button").forEach((button) => {
    button.addEventListener("click", () => {
        let buttonText = button.textContent;

        if (buttonText === "C") {
            currentNumber = "";
            previousNumber = "";
            operation = "";
            display.value = "";
        } else if (buttonText === "DEL") {
            currentNumber = currentNumber.slice(0, -1);
            display.value = currentNumber;
        } else if (buttonText === "/" || buttonText === "*" || buttonText === "-" || buttonText === "+") {
            previousNumber = currentNumber;
            currentNumber = "";
            operation = buttonText;
        } else if (buttonText === "=") {
            let result = eval(`${previousNumber} ${operation} ${currentNumber}`);
            display.value = result;
            currentNumber = result.toString();
            previousNumber = "";
            operation = "";
        } else {
            currentNumber += buttonText;
            display.value = currentNumber;
        }
    });
});