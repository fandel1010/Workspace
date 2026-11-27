let x = 10;

{
    let y = 20;

    console.log("Dentro del bloque:");
    console.log("x =", x);
    console.log("y =", y);
}

console.log("Fuera del bloque:");
console.log("x =", x);

// console.log("y =", y);

// y produce un error porque fue declarada con let
// dentro del bloque. Su alcance está limitado a ese bloque.