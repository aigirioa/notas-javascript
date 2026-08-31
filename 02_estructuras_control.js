///////////////////////////////////////////
// Estructuras de control
///////////////////////////////////////////

// If else
///////////////////////////////////////////
const edad = 18

if (edad >= 18) {
    console.log('Es mayor de edad')
} else if (edad >= 16) {
    console.log('Es casi mayor de edad')
} else {
    console.log('Es menor de edad')
}

// Operador ternario
///////////////////////////////////////////
// condicion ? valorSiVerdadero : valorSiFalso;

// Switch
///////////////////////////////////////////
const dia = 2;

switch (dia) {
    case 1:
        console.log('Lunes')
        break
    case 2:
        console.log('Martes')
        break
    case 3:
        console.log('Miércoles')
        break
    default:
        console.log('Día no válido')
        break
}

///////////////////////////////////////////
// Ciclos o bucles
///////////////////////////////////////////

// While
///////////////////////////////////////////
let cuenta = 10

while (cuenta > 0) {
    if (cuenta % 2 === 0) {
        cuenta--
        continue // Salta a la siguiente iteración del bucle
    }

    if (cuenta === 5) {
        console.log('Llegamos a la mitad')
        break // Sale del bucle
    }

    console.log(cuenta)
    cuenta--
}

// Do while
///////////////////////////////////////////
let numero = 2

do {
    numero--
    console.log(numero)
} while (numero > 5)

// For
///////////////////////////////////////////
for (let valor = 1; valor <= 10; valor++) {
    console.log(valor)
}

// For of
///////////////////////////////////////////
const numeros = [1, 2, 3, 4]

for (const numero of numeros) {
    console.log(numero)
}

///////////////////////////////////////////
// Expresiones y declaraciones
///////////////////////////////////////////
let nombre = 'Alex'     // Declaración (define una variable, función o clase)
2 + 2                   // Expresión (produce un valor)
let suma = 2 + 2        // Declaración con expresión (produce un valor)
