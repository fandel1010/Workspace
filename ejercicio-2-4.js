let contador = 10;

console.log("Valor inicial:", contador);

// Post-incremento
console.log("Post-incremento:", contador++);
console.log("Valor después del post-incremento:", contador);

// Pre-incremento
console.log("Pre-incremento:", ++contador);
console.log("Valor después del pre-incremento:", contador);

// Post-decremento
console.log("Post-decremento:", contador--);
console.log("Valor después del post-decremento:", contador);

// Pre-decremento
console.log("Pre-decremento:", --contador);
console.log("Valor después del pre-decremento:", contador);

/*
Postfijo (contador++):
Primero utiliza el valor actual y después aumenta 1.

Prefijo (++contador):
Primero aumenta 1 y después utiliza el nuevo valor.

Lo mismo ocurre con -- para disminuir.
*/