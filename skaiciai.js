"use strict";

let a = Number(prompt("Iveskite a reiksme"));
let b = Number(prompt("Iveskite b reiksme"));
let c = Number(prompt("Iveskite c reiksme"));
let nan = "nera";
if (a % 3 === 0) {
  console.log(`Atsakymas: ${a}`);
} else if (b % 3 === 0) {
  console.log(`Atsakymas: ${b}`);
} else if (c % 3 === 0) {
  console.log(`Atsakymas: ${c}`);
} else {
  console.log(`Atsakymas: ${nan}`);
}
