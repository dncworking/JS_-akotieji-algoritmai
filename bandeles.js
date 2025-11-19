"use strict";

let a = Number(prompt("Įveskite kainą a:"));
let b = Number(prompt("Įveskite kainą b:"));
let n1 = Number(prompt("Įveskite kiekį n1:"));
let n2 = Number(prompt("Įveskite kiekį n2:"));
let n3 = Number(prompt("Įveskite kiekį n3:"));
let k = Number(prompt("Įveskite bandelės kainą k:"));

let kiekPirkti;

if (k <= a) {
  kiekPirkti = n1;
} else if (k > a && k < b) {
  kiekPirkti = n2;
} else {
  kiekPirkti = n3;
}

let suma = kiekPirkti * k;
alert("Julius sumokės: " + suma + " Lt");
