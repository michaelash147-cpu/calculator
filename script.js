//1. operator functions
let add = function(a,b) {return a + b};
let subtract = function(a,b) {return a - b};
let multiply = function(a,b) {return a * b};
let divide = function(a,b) {return a / b};
//2. variables
let number1;
let operator;
let number2;
//3. operate function
let operate = function(number1, operator, number2) {
    return operator(number1, number2);
};
//4. calculator ui
let body = document.querySelector("body");
let calculator = document.createElement("div");
let screen = document.createElement("div");

screen.classList.add("screen");
screen.textContent = "1425546364";

let emptyBtn = document.createElement("button");
emptyBtn.textContent = "clear";
emptyBtn.addEventListener("click", ()=>{
    number1 = undefined;
    number2 = undefined;
    operator = undefined;
    screen.textContent = "";
})

let buttons = document.createElement("div");

let numbers = document.createElement("div");
numbers.classList.add("numbers")
let operators = document.createElement("div");
operators.classList.add("operators");
let addBtn = document.createElement("button");
addBtn.textContent = "+";
addBtn.addEventListener("click", ()=>{
    operator = add;
})
let subtractBtn = document.createElement("button");
subtractBtn.textContent = "-";
subtractBtn.addEventListener("click", ()=> {
    operator = subtract;
})
let multiplyBtn = document.createElement("button");
multiplyBtn.textContent = "*";
multiplyBtn.addEventListener("click", ()=>{
    operator = multiply;
})
let divideBtn = document.createElement("button");
divideBtn.textContent = "/";
divideBtn.addEventListener("click", ()=>{
    operator = divide;
})
let equalsBtn = document.createElement("button");
equalsBtn.textContent = "=";
equalsBtn.addEventListener("click", ()=>{
    if (operator == divide) {
        if (Number(number2) === 0) {
            screen.textContent = "Error";
            number1 = undefined;
            number2 = undefined;
            operator = undefined;
        }
    } else {
        screen.textContent = operate(Number(number1), operator, Number(number2));
        number1 = undefined;
        number2 = undefined;
        operator = undefined;
    }
    
});
operators.appendChild(addBtn);
operators.appendChild(subtractBtn);
operators.appendChild(multiplyBtn);
operators.appendChild(divideBtn);
operators.appendChild(equalsBtn);

for (let i=0; i<=9; i++) {
    let btn = document.createElement("button");
    btn.textContent = i;
    btn.addEventListener("click", ()=>{
        if (number1===undefined && !operator) {
            number1 = "" + i;
            screen.textContent = number1
        } else if (!operator) {
            number1 += i;
            screen.textContent = number1
        } else if (number2===undefined) {
            number2 = "" + i;
            screen.textContent = number2;
        } else  {
            number2 += i;
            screen.textContent = number2
        }
        }
    );
    numbers.appendChild(btn);
};

buttons.appendChild(operators);
buttons.appendChild(numbers);

calculator.appendChild(screen);
calculator.appendChild(emptyBtn);
calculator.appendChild(buttons)
calculator.classList.add("calculator");

body.appendChild(calculator);





