///////////////////////////////////////////
// Arreglos (Array)
///////////////////////////////////////////
const numeros = [1, 2, 3, 4] // Definir un arreglo
const numeros2 = [13, 14, 15, 11]

numeros[2]          // Acceder a un elemento del arreglo
numeros[1] = 12     // Modificar un elemento del arreglo

numeros.length      // Obtener la longitud del arreglo
numeros.length = 2  // Modificar la longitud del arreglo
numeros.push(5)     // Agregar un elemento al final del arreglo
numeros.pop()       // Eliminar el último elemento del arreglo
numeros.shift()     // Eliminar el primer elemento del arreglo
numeros.unshift(6)  // Agregar un elemento al inicio del arreglo

const todosNumeros = numeros.concat(numeros2)       // Concatenar dos arreglos
const todosNumeros2 = [...numeros, ...numeros2]     // '...' = spread operator (operador de propagación), propaga los elementos

for (const numero of todosNumeros) { // 'for of' recorrer un arreglo
    console.log(numero)
}

todosNumeros2.forEach(function (numero, indice) { // 'forEach' recorrer un arreglo
    console.log('Índice: ' + indice)
    console.log('Número: ' + numero)
})

todosNumeros.indexOf(14)                        // Obtener el índice de un elemento
todosNumeros.includes(10)                       // Determinar si un elemento existe en el arreglo
todosNumeros.some(numero => numero > 15)        // Determinar si al menos un elemento cumple una condicion
todosNumeros.every(numero => numero > 0)        // Determinar si todos los elementos cumplen una condicion
todosNumeros.find(numero => numero < 10)        // Obtener el primer elemento que cumple una condicion
todosNumeros.findIndex(numero => numero < 10)   // Obtener el índice del primer elemento que cumple una condicion

todosNumeros.sort((a, b) => a - b) // Ordenar el arreglo de menor a mayor 'sort()' ordenara los números en función de su valor como cadena de texto, NO de su valor numérico por eso se le pasa la función (a, b) => a - b

const nuevoArreglo = todosNumeros.filter(numero => { // Crea un nuevo arreglo con los elementos que cumplen una condición
    return numero % 2 === 0 // Se filtran los números que son pares
})

const numerosDobles = todosNumeros.map(numero => { // Crea un nuevo arreglo con la misma longitud del original pero con los elementos modificados
    return numero * 2 // Se multiplica cada número por 2
})

todosNumeros.unshift(1, 2, 3, 4, 5, 7, 8) // Agregar varios elementos al inicio del arreglo

const numerosDoblesMayor5 = todosNumeros
                                    .filter(numero => numero > 5)
                                    .map(numero => numero * 2)

const suma = todosNumeros.reduce((acumulador, valorActual) => {     // Permite aplicar diferentes transformaciones/modificaciones sobre los elementos de un arreglo
    return acumulador + valorActual                                 // Suma todos los elementos del arreglo y devuelve un único valor acumulado
}, 0)                                                               // '0' es el valor inicial del acumulador

///////////////////////////////////////////
// Matrices
///////////////////////////////////////////
const matriz = [ // Definir una matriz 2x3
    [1, 2, 3],
    [4, 5, 6]
]

matriz[1][2] // Acceder a un elemento de la matriz

for (let i = 0; i < matriz.length; i++) { // Recorrer una matriz
    for (let j = 0; j < matriz[i].length; j++) {
        console.log(matriz[i][j])
    }
}
