//nombreArray.metodo

console.log("Actividad 1");

function ejercicio1A() {
    console.log("Ejercicio A");

    let colores = ['rojo', 'azul'];
    let nuevaLista = colores.push('verde', 'amarillo');
    console.log(colores);
    console.log(nuevaLista);
}

function ejercicio1B() {
    console.log("Ejercicio B");

    nuevaLista = colores.unshift('negro')
    console.log(colores);
}

function ejercicio1C() {
    console.log("Ejercicio C");

    let eliminados = colores.splice(3, 4);
    console.log(colores);
    console.log(eliminados);
}

function ejercicio1D() {
    console.log("Ejercicio D");

    let eliminar = colores.splice(0);
    console.log(colores);
    console.log(eliminar);
}

function ejercicio1E() {
    console.log("Ejercicio D");

    let colores = ['rojo', 'azul'];
    colores.unshift('morado');
    console.log(colores)
}

console.log("──── ୨୧ ────");

console.log("Actividad 2");

function ejercicio2A() {
    let numeros = [5, 10, 15, 20, 25, 10];
    console.log(numeros)
    console.log(numeros.indexOf(15));
}

function ejercicio2B() {
    let numeros = [5, 10, 15, 20, 25, 10];
    console.log(numeros);
    console.log(numeros.indexOf(10, 5));
}

function ejercicio2C() {
    let numeros = [5, 10, 15, 20, 25, 10];
    console.log(numeros.indexOf(30));
    //Some
    console.log(numeros.some(x => x === 30));
}

function ejercicio2D() {
    let numeros = [5, 10, 15, 20, 25, 10];
    console.log(numeros.some(x => x > 20));
}

console.log("──── ୨୧ ────");

console.log("Actividad 3");

function ejercicio3A() {
    let temperaturas = [0, 10, 20, 30, 40];

}

console.log("──── ୨୧ ────");

console.log("Actividad 4");

function ejercicio4A() {
    let union;
    let parte1 = [1, 2, 3];
    let parte2 = [4, 5, 6];

    union = parte1.concat(parte2);
    console.log(union);
}

function ejercicio4B() {
    let frase = ['Hola', 'mundo', 'desde', 'JavaScript'];
    console.log(frase.join(' '));
}

function ejercicio4C() {
    let frase = ['Hola', 'mundo', 'desde', 'JavaScript'];
    let tomarElementos = frase.slice(0, 3)
    console.log(tomarElementos.join(' '));
}

function ejercicio4D() {
    let frase = ['Hola', 'mundo', 'desde', 'JavaScript'];
    let tomarElementos = frase.slice(1, 3)
    console.log(tomarElementos);
}

console.log("──── ୨୧ ────");

console.log("Actividad 5");

function ejercicio5A() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25];
    let pares = numeros.filter(x => x % 2 === 0);
    console.log(pares);
}

function ejercicio5B() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25];
    let mayores = numeros.filter(x => x > 8);
    console.log(mayores);
}

function ejercicio5C() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25];
    let numerosEn5y15 = numeros.filter(x => x > 5 && x <= 15);
    console.log(numerosEn5y15);
}

function ejercicio5D() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25];
    let multiplos = numeros.filter(x => x % 3 === 0);
    console.log(multiplos);
}

function ejercicio5E() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25];
    let unaCifra = numeros.filter(x => x < 10);
    console.log(unaCifra)
}

console.log("──── ୨୧ ────");

console.log("Actividad 6");

function ejercicio6A() {
    let palabras = ['javascript', 'python', 'java', 'go', 'rust', 'c'];
    let filtrar = palabras.filter((palabra, g) => palabra.length >= 4 && g < 3); //legth ->  sirve para obtener la cantidad de elementos
    console.log(filtrar);
}

function ejercicio6B() {
    let palabras = ['javascript', 'python', 'java', 'go', 'rust', 'c'];
    let mayuscula = palabras.map(x => x.toUpperCase()) //toUpperCase() -> sirve para pasar el string a mayuscula
    console.log(mayuscula);
}

function ejercicio6C() {
    // c) Encuentra la primera palabra que contenga la letra 'a'
    let palabras = ['javascript', 'python', 'java', 'go', 'rust', 'c'];
    let letra = palabras.find(palabra => palabra.includes('a'))
    console.log(letra);
}

function ejercicio6D() {
    // d) Cuenta cuántas palabras terminan en 'a'
    let palabras = ['javascript', 'python', 'java', 'go', 'rust', 'c'];
    let terminarEnA = palabras.filter(palabra => palabra.endsWith('a'));
    console.log(terminarEnA);
}

function ejercicio6E() {
    // e) Crea un nuevo array con la longitud de cada palabra
    let palabras = ['javascript', 'python', 'java', 'go', 'rust', 'c'];
    let longitud = palabras.map(palabra => palabra.length);
    console.log(longitud);
}

console.log("──── ୨୧ ────");

console.log("Actividad 7");

function ejercicio7A() {
    let edades = [16, 18, 21, 19, 22, 17];
    let menorEdad = edades.some(x => x < 18);
    console.log(menorEdad);
}

function ejercicio7B() {
    // b) ¿Todos son mayores de 15?
    let edades = [16, 18, 21, 19, 22, 17];
    let mayores = edades.some(x => x > 15);
    console.log(mayores);
}

function ejercicio7C() {
    let calificaciones = [8, 7, 9, 10, 6];
    let perfecto = calificaciones.some(x => x === 10);
    console.log(perfecto);
}

function ejercicio7C() {
    // d) ¿Todos los precios tienen decimales?
    let precios = [10.50, 25.99, 30.00, 15.75];
    let decimales = precios.every(precio => precio % 1 !== 0) // precio % 1 !== 0 → significa que el número no es entero, es decir, tiene decimales
    console.log(decimales);
}

function ejercicio7D() {
    // e) ¿Hay algún precio mayor a $50?
    let precios = [10.50, 25.99, 30.00, 15.75];
    let mayorA50 = precios.some(precio => precio > 50);
    console.log("Hay precios mayores a 50? " + mayorA50);
}

console.log("──── ୨୧ ────");

console.log("Actividad 8");

//let numeros = [1, 2, 3, 4, 5];
//let precios = [19.99, 25.50, 30.00, 12.75];

function ejercicio8A() {
    // a) Suma todos los números
    let numeros = [1, 2, 3, 4, 5];
    let suma = numeros.reduce((g, n) => g + n);
    console.log("El resultado de la suma es " + suma);
}

function ejercicio8B() {
    // b) Encuentra el producto de todos los números
    let numeros = [1, 2, 3, 4, 5];
    let producto = numeros.reduce((g, n) => g * n);
    console.log("El producto de los números es " + producto);
}

function ejercicio8C() {
    // c) Encuentra el número mayor
    let numeros = [1, 2, 3, 4, 5];
    let max = numeros.reduce((maximo, n) => n > maximo ? n : maximo)
    console.log("El número máximo es " + max);
}

function ejercicio8D() {
    // d) Encuentra el número menor
    let numeros = [1, 2, 3, 4, 5];
    let min = numeros.reduce((minimo, n) => n < minimo ? n : minimo);
    console.log("El número mínimo es " + min);
}

function ejercicio8E() {
    // e) Calcula el promedio de los precios
    let precios = [19.99, 25.50, 30.00, 12.75];
    let suma = precios.reduce((acum, precio) => acum + precio);
    let promedio = suma / precios.length
    console.log("El promedio de los precios es " + promedio.toFixed(2));
}

function ejercicio8F() {
    // f) Cuenta cuántos números son pares
    let numeros = [1, 2, 3, 4, 5];
    let pares = numeros.reduce((acum, num) => {
        if (num % 2 === 0) {
            acum++
        }
        return acum
    }, 0); //El cero se coloca al final para que el acumulador empiece desde 0

    console.log("Cantidad de pares: " + pares);
}

console.log("──── ୨୧ ────");

console.log("Actividad 9");

function ejercicio9A() {
    // a) Convierte a arreglo de palabras y elimina palabras de menos de 4 letras
    let frase = "El rápido zorro marrón salta sobre el perro perezoso";
}