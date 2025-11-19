"use strict";
let h = Number(prompt("Is kokio aukscio soka parasiutininkas?"));
let t = Number(prompt("Per kiek sekundziu issiskeidia jo parasiutas?"));

const g = 9.8;

let fallTime = Math.sqrt((2 * h) / g);

if (t <= fallTime) {
  console.log("Parasiutas issiskleis");
} else {
  console.log("Parasiutas neissiskleis");
}
