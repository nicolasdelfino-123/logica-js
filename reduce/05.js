/* Consigna:
Tenés un array con números positivos y negativos. Usando .reduce():

Calculá la suma de todos los números positivos.

Calculá la suma de todos los números negativos.

Mostrá ambos resultados por separado.

📥 Entrada:

const numeros = [10, -5, 7, -3, 4, -2]; */

const positivosNegativos = (arr) => {

    return arr.reduce((acc, current) => {
        let accu = { positivos: 0, negativos: 0 }
        if (current < 0) {
            accu.positivos = accu.positivos + acc
        } else if (current > 0) {
            accu.negativos = accu.negativos + acc
        }
    })
}

const resultado = positivosNegativos([10, -5, 7, -3, 4, -2])
console.log(accu.positivos)
console.log(accu.negativos)


/* respuesta correcta
const positivosNegativos = (arr) => {
  return arr.reduce((acc, current) => {
    if (current > 0) {
      acc.positivos = acc.positivos + current;
    } else if (current < 0) {
      acc.negativos = acc.negativos + current;
    }
    return acc; // 🔹 Clave: devolver el acumulador
  }, { positivos: 0, negativos: 0 }); // 🔹 Clave: valor inicial
}

const resultado = positivosNegativos([10, -5, 7, -3, 4, -2]);
console.log("Positivos:", resultado.positivos);  // 21
console.log("Negativos:", resultado.negativos);  // -10 */