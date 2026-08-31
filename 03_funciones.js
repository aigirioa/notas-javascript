///////////////////////////////////////////
// Funciones o Métodos
///////////////////////////////////////////
function numeroAleatorio() {
    const numeroAleatorio = Math.random() // 'Math.random()' genera un número aleatorio entre 0 y 1
    const multiplicacion = numeroAleatorio * 10
    const numeroEntero = Math.floor(multiplicacion) // 'Math.floor()' redondea hacia abajo al entero más cercano
    const resultado = numeroEntero + 1 // Suma 1 para obtener un número entre 1 y 10

    return resultado
}

const numero = numeroAleatorio() // Llama a la función 'numeroAleatorio()'

function saludar(nombre) { // función que recibe un parámetro 'nombre'
    console.log('Hola ' + nombre)
}

saludar('Alex') // Llama la función 'saludar' con el argumento 'Alex'

///////////////////////////////////////////
// Funciones anónimas
///////////////////////////////////////////

// Función de expresión (Function expression)
///////////////////////////////////////////
const suma = function (a, b) { // Función anónima asignada a la variable 'suma'
    return a + b
}

suma(2, 3) // Llama a la función 'suma' con los argumentos 2 y 3

// Función flecha (Arrow function)
///////////////////////////////////////////
const multiplicar = () => {
    return 2 * 3
}

multiplicar()

///////////////////////////////////////////
// Recursividad
///////////////////////////////////////////
function cuentaAtras(numero) {
    if (numero < 0) { return } // Condición base para detener la recursividad

    console.log(numero)

    cuentaAtras(numero - 1) // Llama a la función 'cuentaAtras' con el número decrementado en 1
}

cuentaAtras(5) // Llama a la función 'cuentaAtras' con el argumento 5

///////////////////////////////////////////
// Ámbito (Scope)
///////////////////////////////////////////
let nombre = 'Ana' // Variable global

function saludar() {
    let apellido = 'García' // Variable local
    console.log(nombre + ' ' + apellido) // Puede acceder a ambas
}

saludar()
console.log(nombre)
console.log(apellido) // ERROR, apellido no está definido

///////////////////////////////////////////
// Clausuras (Closures)
///////////////////////////////////////////
function crearContador() {
    let cuenta = 0 // Variable en el scope padre

    return function() {
        cuenta++ // La función interna "recuerda" cuenta
        return cuenta
    }
}

const contador = crearContador() // Llama a la función 'crearContador' y asigna la función interna a 'contador'

console.log(contador()) // 1
console.log(contador()) // 2
console.log(contador()) // 3
