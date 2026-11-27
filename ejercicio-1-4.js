let precio = "350";

console.log("Precio original:", precio);
console.log("Tipo original:", typeof precio);

// Convertimos el string a número
let precioNumero = Number(precio);

console.log("Precio convertido:", precioNumero);
console.log("Tipo convertido:", typeof precioNumero);

// Sumamos 100
precioNumero = precioNumero + 100;

console.log("Precio con 100 adicionales:", precioNumero);

// Convertimos el resultado a string
let precioTexto = String(precioNumero);

console.log("Resultado como string:", precioTexto);
console.log("Tipo:", typeof precioTexto);

// Concatenamos el texto
let resultado = precioTexto + " pesos colombianos";

console.log("Resultado final:", resultado);