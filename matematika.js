"use strict";
let a = Number(prompt("Kokius pazimius gavo Petriukas?"));
let b = Number(prompt("Kokius pazimius gavo Petriukas?"));
let c = Number(prompt("Kokius pazimius gavo Petriukas?"));
let d = Number(prompt("Kokius pazimius gavo Petriukas?"));
let e = Number(prompt("Kokius pazimius gavo Petriukas?"));

const vidurkis = (a + b + c + d + e) / 5;

if (vidurkis > 9) {
  console.log("Petriukas gaus tris saldainius");
} else if (vidurkis >= 7 && vidurkis <= 9) {
  console.log("Petriukas gaus du saldainius");
} else {
  console.log("Petriukas gaus viena saldaini");
}
