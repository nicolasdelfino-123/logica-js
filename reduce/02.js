/* 🧮 2. sumEvenNumbers

Escribe una función llamada sumEvenNumbers que reciba un array de números y retorne la suma de todos los números pares. */
function sumEvenNumbers(arr) {
    return arr.reduce((acc, current) => current % 2 === 0 ? acc + current : acc, 0)
}



let output = sumEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(output); // --> 12
