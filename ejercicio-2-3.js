let esMayorDeEdad = true;
let tieneDocumento = true;
let esColombia = true;

console.log(
    "Es mayor de edad Y tiene documento:",
    esMayorDeEdad && tieneDocumento
);

console.log(
    "Es mayor de edad O es de Colombia:",
    esMayorDeEdad || esColombia
);

console.log(
    "NO tiene documento:",
    !tieneDocumento
);