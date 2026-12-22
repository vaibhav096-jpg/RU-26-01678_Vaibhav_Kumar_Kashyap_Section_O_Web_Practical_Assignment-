

function addition() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let sum = a + b;

    document.getElementById("result").innerHTML = "Result: " + sum;
}


function subtraction() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let difference = a - b;

    document.getElementById("result").innerHTML = "Result: " + difference;
}


function multiplication() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let product = a * b;

    document.getElementById("result").innerHTML = "Result: " + product;
}


function division() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    if (b === 0) {
        document.getElementById("result").innerHTML =
            "Error: Cannot divide by zero";
    }
    else {
        let quotient = a / b;

        document.getElementById("result").innerHTML =
            "Result: " + quotient;
    }
}

document.getElementById("add").addEventListener("click", addition);

document.getElementById("subtract").addEventListener("click", subtraction);

document.getElementById("multiply").addEventListener("click", multiplication);

document.getElementById("divide").addEventListener("click", division);
