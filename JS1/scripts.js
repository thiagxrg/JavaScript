
//Ejercicio 1 
function mostrarMensaje() {
    const resultado = document.getElementById('resultado');
    resultado.innerText = "Hola mundo";
}

//Ejercicio 2

function sumarNumeros() {
    const num1 = document.getElementById('input1').value;
    const num2 = document.getElementById('input2').value;
    const suma = parseInt(num1) + parseInt(num2);

    const resultado = document.getElementById('resultadoSuma');
    
    resultado.innerText = "la suma es " + suma ;
}

//Ejercico 3

function FondoRojo() {
    document.body.style.backgroundColor = 'red';
}

function FondoAzul() {
    document.body.style.backgroundColor = 'blue';
}

function FondoVerde(){
    document.body.style.backgroundColor = 'green ';
}


//Ejercicio 4
let clicks = 0;

function contadorClicks() { 
    clicks++;
    document.getElementById('contador').innerText = "clicks " + clicks;
}


//Ejercicio 5
function agregarEquipo(){
    const equipo = document.getElementById('aggElementos').value;
    const lista = document.createElement('li');
    lista.textContent = equipo;
    document.getElementById('listaEquipos').appendChild(lista);
}


//Ejercicio 6
function Formulario(){
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    const email = document.getElementById('email').value;

    const alerta = document.getElementById('alerta');

    if(nombre == '' || edad == '' ||email == ''){
        alerta.innerText = "Por favor, complete todos los campos";
    }else{
            alerta.innerText = "Formulario enviado correctamente";
    }
}

//Ejercicio 7
let primerNumero;
let operacion;

function calculadora(operador){

    primerNumero = Number(document.getElementById("numero").value);
    operacion = operador;
    document.getElementById("numero").value = "";

}

function calcular(){

    let segundoNumero = Number(document.getElementById("numero").value);
    let resultado;

    switch(operacion){

        case "+":
            resultado = primerNumero + segundoNumero;
            break;

        case "-":
            resultado = primerNumero - segundoNumero;
            break;

        case "*":
            resultado = primerNumero * segundoNumero;
            break;

        case "/":
            resultado = primerNumero / segundoNumero;
            break;

    }

    document.getElementById("resultadoCal").innerText = resultado;
}



//Ejercicio 8
function agregarTarea(){

    const tarea = document.getElementById("tarea").value;
    const listaTareas = document.createElement("li");

    listaTareas.textContent = tarea;
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.onclick = function(){
        listaTareas.remove();
    };

    listaTareas.appendChild(botonEliminar);
    document.getElementById("listaTareas").appendChild(listaTareas);
    document.getElementById("tarea").value = "";
}


//Ejercicio 9

let segundos = 0;
let intervalo;
function iniciar(){

    if(!intervalo){
        intervalo = setInterval(function(){
            segundos++;
            document.getElementById("temporizador").innerText = segundos;
        },1000);
    }
}

function detener(){
    clearInterval(intervalo);
}

function reiniciar(){
    clearInterval(intervalo);
    segundos = 0;
    document.getElementById("temporizador").innerText = segundos;
}
