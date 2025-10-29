/* 🧩 1. getSmallestNumber

Escribe una función llamada getSmallestNumber que reciba un array de números y retorne el número más chico. */

const getSmallestNumber = (arr) => {
    return arr.reduce((acc, num) => num < acc ? num : acc)
}




let output = getSmallestNumber([8, 3, 10, 2, 5]);
console.log(output); // --> 2
