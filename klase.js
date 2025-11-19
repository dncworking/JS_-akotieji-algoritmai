"use strict";

let a = Number(prompt("Koks a kalses vidurkis?"));
let b = Number(prompt("Koks b kalses vidurkis?"));
let c = Number(prompt("Koks c kalses vidurkis?"));
let d = Number(prompt("Koks d kalses vidurkis?"));

let max = Math.max(a, b, c, d);

let klase = "";

if (max === a) {
  klase = "a";
} else if (max === b) {
  klase = "b";
} else if (max === c) {
  klase = "c";
} else {
  klase = "d";
}
console.log(`Didziausias vidurkis: ${max} klase: ${klase}`);

console.log(`A klase atsilieka: ${(max - a).toFixed(1)}`);
console.log(`B klase atsilieka: ${(max - b).toFixed(1)}`);
console.log(`C klase atsilieka: ${(max - c).toFixed(1)}`);
console.log(`D klase atsilieka: ${(max - d).toFixed(1)}`);
