//Operadores Lógicos

// > Maior que
// < Menor que
// >= Maior ou igual a
// <= Menor ou igual a
// == Igual a
// != Diferente de


//condicion con el ==
/*
let a = 5;
let b = 10;
if (a == b) {
    console.log("a é igual a b");
} else {
    console.log("a é diferente de b");
}
*/

// Condicion con el ===
/*
let a = 5;
let b = "5";

if (a === b) {
    console.log("a é igual a b");
}
else {
    console.log("a é diferente de b");
}
*/
//Diferencia entre == y ===
// El operador == compara los valores de las variables.
// === compara tanto los valores como los tipos de datos. En el ejemplo anterior, a es un número y b es una cadena de texto.

// Operadores lógicos 
// AND (&&) 
//  OR (||) 
//  NOT (!)

//Concatenar condiciones en una sentencia if
/*
let edad = 19;
if (edad >= 18 && edad > 30) {
    console.log("la persona es mayor de edad o tiene más de 30 años");
}else {
    console.log("la persona supera la edad o es menor de edad");
}
*/

//condicion con operador logico NOT 
let esmayordeedad= true;

if (!esmayordeedad) {
    console.log("la persona es menor de edad");
}