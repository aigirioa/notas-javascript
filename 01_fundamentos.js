// JavaScript

///////////////////////////////////////////
// Tipos de datos
///////////////////////////////////////////

// Primitivos
///////////////////////////////////////////
// number
// string
// boolean
// null
// undefined (No definido)
// symbol
// bigint

// Objetos envolventes (Object Wrappers)
///////////////////////////////////////////
// Crea temporalmente un objeto wrapper alrededor del valor primitivo
// Ejecuta el método en ese objeto
// Destruye el objeto wrapper inmediatamente después

let texto = 'JavaScript'

// Cuando escribes texto.toUpperCase(), JavaScript hace esto internamente:
// 1. Crea: new String("JavaScript")
// 2. Llama al método: new String("JavaScript").toUpperCase()
// 3. Devuelve el resultado: "JAVASCRIPT"
// 4. Destruye el objeto temporal

// Plantillas de cadena (Template literals)
///////////////////////////////////////////
let nombre = 'Juan'
let edad = 25
let mensaje = `Hola, me llamo ${nombre} y tengo ${edad} años.` // `` = backticks (acentos graves), '${}' = interpolación, variables dentro de una cadena

///////////////////////////////////////////
// Operadores
///////////////////////////////////////////

// Aritméticos
///////////////////////////////////////////
// +   suma
// -   resta
// *   multiplicación
// /   división
// %   módulo (resto de la división)
// **  exponente

// Comparación
///////////////////////////////////////////
// >       mayor que
// <       menor que
// >=      mayor o igual que
// <=      menor o igual que
// ==      igual que (compara valores)
// ===     estrictamente igual que (compara valores y tipos)
// !=      diferente que (compara valores)
// !==     estrictamente diferente que (compara valores y tipos)

// Lógicos
///////////////////////////////////////////
// &&  AND
// ||  OR
// !   NOT

///////////////////////////////////////////
// Variables
///////////////////////////////////////////
// Convención para definir nombres
    // Variables: camelCase, snake_case
    // Funciones: camelCase
    // Clases: PascalCase

let number = 8
const PI = 3.1416 // Constante, no se puede reasignar
var name = 'Juan' // No se recomienda usar var, es obsoleta

console.log(number) // Mostrar/Imprimir en consola
console.error('Error')
console.warn('Advertencia')
console.info('Información')

///////////////////////////////////////////
// Typeof (Determina el tipo de dato)
///////////////////////////////////////////
const MAGIC_NUMBER = 7
typeof MAGIC_NUMBER // 'number'
