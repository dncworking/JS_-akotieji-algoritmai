"use strict";

let variantas = Number(prompt("Iveskite uzduoties varjanta"));
let a = Number(prompt("Iveskite a reiksme"));
let b = Number(prompt("Iveskite b reiksme"));
let x;
if (variantas === 1) {
  x = a * b + 3;
} else if (variantas === 2) {
  x = a + b;
} else if (variantas === 3) {
  x = a - b;
} else {
  console.log(`nera tokio varjanto`);
}

console.log(`Atsakymas: x = ${x}`);
