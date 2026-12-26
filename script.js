function add(a, b) {
    return a + b;
}

function subtract(a, b){
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let numberOneArr = [];
let currentNumber = 0;
let operator = "";
let firstNumber = '';
let secondNumber = '';
let result = '';

function operate(numOne, operator, numTwo) {
    let result = 0;
    if (operator === "+") {
        result = add(numOne, numTwo);
    } else if (operator === "-") {
        result = subtract(numOne, numTwo);
    } else if (operator === "*") {
        result = multiply(numOne, numTwo);
    } else if (operator === "/") {
        result = divide(numOne, numTwo);
    }
    return result;
}

const output = document.getElementById("output");
const numbersBtn = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const equal = document.getElementById("equal");
const eraseLast = document.getElementById("erase-last");
const clearAll = document.getElementById("clear-all");
const errorMessage = "ERROR";
const point = document.getElementById("point");
const zero = document.getElementById("zero");
const plusMinus = document.getElementById("plus-minus");

plusMinus.addEventListener("click", e => {
    if (!numberOneArr.includes("-")) {
            numberOneArr.unshift("-");
        } else if (numberOneArr.join("") <= 0) {
            numberOneArr.shift(0);
        }
    if (result !== '') {
        result = '';
        firstNumber = '';
        secondNumber = '';
        operator = '';
        currentNumber = '';
    }
    output.textContent = numberOneArr.join("");
    currentNumber = Number(numberOneArr.join(""));
    console.log(`first number: ${firstNumber}`);
    console.log(`second number: ${secondNumber}`);
    console.log(`operator: ${operator}`);
    console.log(`result: ${result}`);
    console.log(`current number: ${currentNumber}`);
    console.log(`number one array: ${numberOneArr}`);
    console.log("");
})

point.addEventListener("click", e => {
    if (numberOneArr.length === 0 || numberOneArr.length === 1 && numberOneArr.at(0) === "-") {
        numberOneArr.push("0");
        numberOneArr.push(".");
        zero.disabled = false;
    } else {
        numberOneArr.push('.');
    }
    if (numberOneArr.includes(".")) {
        e.target.disabled = true;
        zero.disabled = false
    } else {
        e.target.disabled = false;
    }
    if (result !== '') {
        firstNumber = '';
        secondNumber = '';
        result = '';
    }
    output.textContent = numberOneArr.join("");
})

numbersBtn.forEach(btn => {
    btn.addEventListener("click", e => {
        if (numberOneArr.at(1) === "0" && numberOneArr.includes("-") && !numberOneArr.includes(".")) {
            numberOneArr.pop();
        }
        if (numberOneArr.length !== 0) {
            zero.disabled = false;
        }
        if (firstNumber !== '' 
            && secondNumber !== ''
            && currentNumber !== 0) {
                firstNumber = '';
                secondNumber = '';
                result = '';
                currentNumber = 0;
                numberOneArr.splice(0);
            }
        if (numberOneArr.length < 11) {
            numberOneArr.push(e.target.textContent);
            currentNumber = Number(numberOneArr.join(''));
        }
        if (numberOneArr.includes(".")) {
            point.disabled = true;
        } else {
            point.disabled = false;
            if (numberOneArr.at(0) === '0' && numberOneArr.length > 1) {
                numberOneArr.shift();
                output.textContent = 0;
            }
        }
        output.textContent = numberOneArr.join('');
            console.log(`first number: ${firstNumber}`);
    console.log(`second number: ${secondNumber}`);
    console.log(`operator: ${operator}`);
    console.log(`result: ${result}`);
    console.log(`current number: ${currentNumber}`);
    console.log(`number one array: ${numberOneArr}`);
    console.log("");
    })
});



operators.forEach(btn => {
    btn.addEventListener ("click", e => {
        if (firstNumber !== ''
            && secondNumber !== ''
            && result !== ''
            && currentNumber === ''
        ) {
            firstNumber = result;
            result = '';
        }
        point.disabled = false;
        if (firstNumber === '') {
            firstNumber = currentNumber;
            output.textContent = firstNumber;
        } else {
            secondNumber = currentNumber;
            output.textContent = firstNumber;
        }
        if (firstNumber !== '' && secondNumber !== '') {
            
                result = '';
                firstNumber = operate(firstNumber, operator, secondNumber);
                firstNumber = Math.round(firstNumber * 100000) / 100000;
                secondNumber = '';
                operator = '';
                output.textContent = firstNumber
        }
        if (firstNumber === Infinity
            || String(firstNumber).length > 11
        ) {
                output.textContent = errorMessage;
                result = '';
                firstNumber = '';
                secondNumber = '';
                currentNumber = 0;
                eraseLast.disabled = true;
                point.disabled = true;
                zero.disabled = true;
                equal.disabled = true;
                operators.forEach(btn => (btn.disabled = true));
                numbersBtn.forEach(btn => (btn.disabled = true));
            }
        currentNumber = '';
        operator = e.target.textContent;
        numberOneArr.splice(0);
            console.log(`first number: ${firstNumber}`);
    console.log(`second number: ${secondNumber}`);
    console.log(`operator: ${operator}`);
    console.log(`result: ${result}`);
    console.log(`current number: ${currentNumber}`);
    console.log(`number one array: ${numberOneArr}`);
    console.log("");
    });
});


equal.addEventListener("click", e => {
    if (firstNumber === ''
        && secondNumber === ''
    ) {output.textContent = currentNumber} else if 
        (firstNumber !== ''
        && secondNumber === '') 
            { if (currentNumber !== '')
                {secondNumber = currentNumber;} else {
                secondNumber = firstNumber;
            }
    } 
    if (firstNumber !== ''
        && secondNumber !== ''
    ) { if (secondNumber === 0 && operator === '/') {
        output.textContent = errorMessage;
        result = '';
        firstNumber = '';
        secondNumber = '';
        currentNumber = 0;
        point.disabled = true;
        zero.disabled = true;
        e.target.disabled = true;
        eraseLast.disabled = true;
        operators.forEach(btn => (btn.disabled = true));
        numbersBtn.forEach(btn => (btn.disabled = true));
    } else {
        if (result !== '') {
            firstNumber = result;
            result = operate(result, operator, secondNumber);
            result = Math.round(result * 100000) / 100000;
            output.textContent = result;
        } else {
            result = operate(firstNumber, operator, secondNumber);
            result = Math.round(result * 100000) / 100000;
            output.textContent = result;
        }
    }
    }
    if (String(result).length > 11) {
        output.textContent = errorMessage;
        result = '';
        firstNumber = '';
        point.disabled = true;
        zero.disabled = true;
        secondNumber = '';
        currentNumber = 0;
        e.target.disabled = true;
        eraseLast.disabled = true;
        operators.forEach(btn => (btn.disabled = true));
        numbersBtn.forEach(btn => (btn.disabled = true));
    }
    numberOneArr.splice(0);
        console.log(`first number: ${firstNumber}`);
    console.log(`second number: ${secondNumber}`);
    console.log(`operator: ${operator}`);
    console.log(`result: ${result}`);
    console.log(`current number: ${currentNumber}`);
    console.log(`number one array: ${numberOneArr}`);
    console.log("");
});

eraseLast.addEventListener("click", () => {
    numberOneArr = String(output.textContent).split("");
    numberOneArr.pop();
    output.textContent = numberOneArr.join("");
    currentNumber = Number(numberOneArr.join(""));
    numberOneArr.length >= 1 ? output.textContent = numberOneArr.join("") : output.textContent = currentNumber;
    if (firstNumber !== ''
        && secondNumber !== ''
        && operator !== ''
        && result !== ''
    ) {
        firstNumber = '';
        secondNumber = '';
        operator = '';
        result = '';
    }
        console.log(`first number: ${firstNumber}`);
    console.log(`second number: ${secondNumber}`);
    console.log(`operator: ${operator}`);
    console.log(`result: ${result}`);
    console.log(`current number: ${currentNumber}`);
    console.log(`number one array: ${numberOneArr}`);
    console.log("");
});

clearAll.addEventListener("click", () => {
    numbersBtn.forEach(btn => (btn.disabled = false));
    operators.forEach(btn => (btn.disabled = false));
    equal.disabled = false;
    point.disabled = false;
    zero.disabled = false;
    eraseLast.disabled = false;
    firstNumber = '';
    operator = '';
    secondNumber = '';
    result = '';
    currentNumber = 0;
    numberOneArr.splice(0);
    output.textContent = 0;
    console.log(`first number: ${firstNumber}`);
    console.log(`second number: ${secondNumber}`);
    console.log(`operator: ${operator}`);
    console.log(`result: ${result}`);
    console.log(`current number: ${currentNumber}`);
    console.log(`number one array: ${numberOneArr}`);
    console.log("");
})