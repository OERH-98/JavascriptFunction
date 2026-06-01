//Operaciones matemáticas
function Dividir(a, b) {
    if (b != 0) {
        return a / b;
    }
    else {
        return "No se puede dividir entre cero"
    }
}

function Sumar(a, b) {
    return a + b;
}

function Restar(a, b) {
    return a - b;
}

function Multiplicar(a, b) {
    return a * b;
}

//Función de los botones
const btnSumar = document.getElementById("btnSumar"); //Llamamos a los botones por ID
const btnRestar = document.getElementById("btnRestar");
const btnMultiplicar = document.getElementById("btnMultiplicar");
const btnDividir = document.getElementById("btnDividir");

//Eventos de los botones
btnSumar.addEventListener("click", function () {
    const num1 = parseFloat(document.getElementById("num1").value);//Obtener valores de los input
    const num2 = parseFloat(document.getElementById("num2").value);

    console.log(num1)
    const resultado = Sumar(num1, num2); //Llamar a la función Sumar

    //alert("Respuesta: " + resultado);

    Swal.fire({
        title: 'Resultado',
        text: resultado,
        icon: 'success',
        confirmButtonText: 'Cool'
    })
});

btnRestar.addEventListener("click", function () {
    const num1 = parseFloat(document.getElementById("num1").value);//Obtener valores de los input
    const num2 = parseFloat(document.getElementById("num2").value);

    const resultado = Restar(num1, num2); //Llamar a la función Restar

    //alert("Respuesta: " + resultado);

    Swal.fire({
        title: 'Resultado',
        text: resultado,
        icon: 'success',
        confirmButtonText: 'Cool'
    })
});

btnMultiplicar.addEventListener("click", function () {
    const num1 = parseFloat(document.getElementById("num1").value);//Obtener valores de los input
    const num2 = parseFloat(document.getElementById("num2").value);

    const resultado = Multiplicar(num1, num2); //Llamar a la función Multiplicar

    //alert("Respuesta: " + resultado);

    Swal.fire({
        title: 'Resultado',
        text: resultado,
        icon: 'success',
        confirmButtonText: 'Cool'
    })
});

btnDividir.addEventListener("click", function () {
    const num1 = parseFloat(document.getElementById("num1").value);//Obtener valores de los input
    const num2 = parseFloat(document.getElementById("num2").value);

    const resultado = Dividir(num1, num2); //Llamar a la función Dividir

    //alert("Respuesta: " + resultado);

    Swal.fire({
        title: 'Resultado',
        text: resultado,
        icon: 'success',
        confirmButtonText: 'Cool'
    })
});