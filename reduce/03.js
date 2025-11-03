/* ✅ 📌 CONSIGNA 1 — Sumar todos los números de un array

📥 Entrada: un array de números.
📤 Salida: un solo número que sea la suma total. */

const sumNum = (arr) => {
    return arr.reduce((acc, current) => current + acc, 0)
}



let resultado = sumNum([2, 2, 4, 2])
console.log(resultado)