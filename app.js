var display = document.getElementById("display")
var firstnum = ""
var secondnum = ""
var operater =""
function addvalue(value){
    if(value === "+" || value === "-" || value === "*" || value === "/" || value === "%"){
        operater = value;
    }else{
        if(operater === ""){
        firstnum += value;
        display.value = firstnum;
        }else{
            secondnum += value;
            display.value = firstnum + operater + secondnum
        }
    }
}

function clearData(){
    firstnum ="";
    secondnum ="";
    operater = "";
    display.value = "";
}

function deleteLast() {

    if (secondnum !== "") {
        secondnum = secondnum.slice(0, -1);
    } 
    else if (operater !== "") {
      operater = "";
    } 
    else if (firstnum !== "") {
       firstnum = firstnum.slice(0, -1);
    }

    display.value = firstnum + operater + secondnum;
}
function calculate() {

    var num1 = Number(firstnum);
    var num2 = Number(secondnum);
    var result = 0;

    if (operater === "+") {
        result = num1 + num2;
    } 
    else if (operater === "-") {
        result = num1 - num2;
    } 
    else if (operater === "*") {
        result = num1 * num2;
    } 
    else if (operater === "/") {
        result = num1 / num2;
    } 
    else if (operater === "%") {
        result = num1 % num2;
    }

    display.value = result;

    firstnum = result.toString();
    secondnum = "";
    operater = "";
}


// function calculate() {

//     let expression = display.value;

//     // Step 1: numbers aur operators alag karo
//     let numbers = expression.split(/[\+\-\*\/%]/);
//     let operators = expression.replace(/[0-9.]/g, "").split("");

//     // Convert numbers from text to real numbers
//     for (let i = 0; i < numbers.length; i++) {
//         numbers[i] = Number(numbers[i]);
//     }

//     // Step 2: Pehle * / % solve karo
//     for (let i = 0; i < operators.length; i++) {
//         if (operators[i] === "*" || operators[i] === "/" || operators[i] === "%") {

//             if (operators[i] === "*")
//                 numbers[i] = numbers[i] * numbers[i + 1];

//             if (operators[i] === "/")
//                 numbers[i] = numbers[i] / numbers[i + 1];

//             if (operators[i] === "%")
//                 numbers[i] = numbers[i] % numbers[i + 1];

//             numbers.splice(i + 1, 1);
//             operators.splice(i, 1);
//             i--;
//         }
//     }

//     // Step 3: Ab + - solve karo
//     let result = numbers[0];

//     for (let i = 0; i < operators.length; i++) {

//         if (operators[i] === "+")
//             result += numbers[i + 1];

//         if (operators[i] === "-")
//             result -= numbers[i + 1];
//     }

//     display.value = result;
// }



