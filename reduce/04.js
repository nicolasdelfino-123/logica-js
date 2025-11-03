/* Tenés el siguiente array de gastos del día:

const gastos = [50, 30, 20, 10];


Calculá cuánto te queda si arrancaste el día con $200 y le restás estos gastos uno por uno usando .reduce()
👉 O sea: 200 - 50 - 30 - 20 - 10 */

function resta(arr) {
    return arr.reduce((acc, current) => acc - current, 200)
}

const resultado = resta([50, 30, 20, 10])
console.log(resultado)