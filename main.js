let clear = document.getElementById("clear");
let parentheses = document.getElementById("parentheses");
let persent = document.getElementById("persent");
let divide = document.getElementById("divide");
let seven = document.getElementById("seven");
let eight = document.getElementById("eight");
let nine = document.getElementById("nine");
let multiple = document.getElementById("multiply");
let four = document.getElementById("four");
let five = document.getElementById("five");
let six = document.getElementById("six");
let minus = document.getElementById("minus");
let one = document.getElementById("one");
let two = document.getElementById("two");
let three = document.getElementById("three");
let plus = document.getElementById("plus");
let plusminus = document.getElementById("plusminus");
let zero = document.getElementById("zero");
let dot = document.getElementById("dot");
let equal = document.getElementById("equal");

let inputExpression = document.getElementById("input-expression");
let finalResult = document.getElementById("final-result");
let deleteBtn = document.getElementById("delete");

let allButtons = Array.from(document.getElementsByTagName("button"));
const operators = ["+", "-", "*", "/"];

allButtons.forEach((button) => {
	if (button.innerHTML == "C" || button.innerHTML == "=" || button.value == "del" || button.value == "none") {
		return;
	}
	button.addEventListener("click", () => {
		if (finalResult.innerHTML == "") {
			inputExpression.innerHTML = "";
            finalResult.innerHTML = "0";
		}
		if (inputExpression.innerHTML == "0") {
			inputExpression.innerHTML = "";
		}
		inputExpression.innerHTML = inputExpression.innerHTML + button.innerHTML;
        const expression = inputExpression.innerHTML;
        const hasOperator = operators.some(op => expression.includes(op));
        if(hasOperator) {
            finalResult.innerHTML = eval(inputExpression.innerHTML);
            
        }
	});
});

//equal
equal.addEventListener("click", () => {
	let output = eval(inputExpression.innerHTML);
	finalResult.innerHTML = "";
	inputExpression.innerHTML = output;
});

// clear
clear.addEventListener("click", () => {
	finalResult.innerHTML = "0";
	inputExpression.innerHTML = "";
});
//delete
deleteBtn.addEventListener("click", () => {
	inputExpression.innerHTML = inputExpression.innerHTML.slice(0, -1);
});

// add from keyboard
document.addEventListener("keydown", (event) => {
  const map = {
    "+": plus,
    "-": minus,
    "*": multiple,
    "/": divide,
    ".": dot,
    "0": zero,
    "1": one,
    "2": two,
    "3": three,
    "4": four,
    "5": five,
    "6": six,
    "7": seven,
    "8": eight,
    "9": nine,
  };

  if (event.key === "Enter") equal.click();
  else if (event.key === "Backspace") deleteBtn.click();
  else if (event.key === "Delete") clear.click();
  else if (map[event.key]) map[event.key].click();
});