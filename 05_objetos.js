///////////////////////////////////////////
// Objetos
///////////////////////////////////////////
const persona = {
    nombre: 'Alex',
    edad: 25,
    pasatiempos: ['programar', 'ver videos', 'jugar videojuegos'], // Arreglo dentro de un objeto
    direccion: { // Objeto dentro de un objeto
        ciudad: 'Medellín',
        pais: 'Colombia'
    },
    transporte: function(vehiculo) { // Función dentro de un objeto
        return 'Me transporto en ' + vehiculo
    },
    transporte2(vehiculo) { // Otra forma de definir una función dentro de un objeto
        return 'Me transporto en ' + vehiculo
    }
}

persona.nombre              // Acceder a una propiedad del objeto
persona['edad']             // Otra forma de acceder a una propiedad del objeto
persona.pasatiempos[0]      // Acceder a un elemento del arreglo dentro del objeto
persona.direccion.ciudad    // Acceder a una propiedad del objeto dentro del objeto
persona.transporte('moto')  // Llamar a la función dentro del objeto

persona.trabaja = true      // Agregar una nueva propiedad al objeto
persona.edad = 24           // Modificar una propiedad del objeto
delete persona.edad         // Eliminar una propiedad del objeto

// Destructuración (Destructuring)
///////////////////////////////////////////
const nombre = 'Spiderman'

const pelicula = {
    nombre, // Si la propiedad y el valor tienen el mismo nombre, se puede omitir el valor
    genero: 'Acción',
    anio: 2002,
    reparto: ['Tobey Maguire', 'Kirsten Dunst', 'Willem Dafoe'],
}

const { genero, reparto } = pelicula            // Destructuración de un objeto, se crean variables con el mismo nombre que las propiedades del objeto
const { puntuacion = 95 } = pelicula            // Destructuración de un objeto con valor por defecto, si la propiedad no existe, se asigna el valor por defecto
const { nombre: nombrePelicula } = pelicula     // Renombrar la propiedad 'nombre' a 'nombrePelicula', porque 'nombre' ya está siendo usada como variable sino da ERROR

for (const propiedad in pelicula) {     // IMPORTANTE, 'for in' recorrer un OBJETO
    console.log(propiedad)              // Muestra el nombre de la propiedad
    console.log(pelicula[propiedad])    // Muestra el valor de la propiedad
}

Object.keys(pelicula)       // Devuelve un arreglo con los nombres de las propiedades del objeto
Object.values(pelicula)     // Devuelve un arreglo con los valores del objeto
Object.entries(pelicula)    // Devuelve un arreglo de arreglos con los nombres y valores de las propiedades del objeto

// Operador de encadenamiento opcional (Optional chaining operator)
///////////////////////////////////////////
const gameSystem = {
    nombre: 'PS5',
    precio: 2000000,
    caracteristicas: {
        cpu: 'AMD Ryzen Zen 2',
        gpu: 'AMD RDNA 2',
        ram: '16GB GDDR6',
        almacenamiento: '1TB',
        color: 'blanco'
    }
}
const buscar = 'caracteristicas'

gameSystem.especificaciones?.cpu    // Devuelve 'undefined', la propiedad 'especificaciones' no existe, pero no da ERROR por el operador '?'
gameSystem.propiedad?.no?.existe    // Devuelve 'undefined' y no ERROR por el operador '?'
gameSystem.caracteristicas?.cpu     // Devuelve el valor de 'cpu' porque la propiedad 'caracteristicas' existe
gameSystem?.[buscar]?.cpu           // Otra forma, devuelve el valor de 'cpu' usando una variable para acceder a la propiedad 'caracteristicas' del objeto 'gameSystem'
