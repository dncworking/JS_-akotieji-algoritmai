"use strict";

let pauksciai = prompt("Kiek kiekvienos rusies pauksciu liko ziemoti?");
let skaiciai = pauksciai.split(" ").map(Number);
skaiciai.sort((a, b) => b - a);

let max = Math.max(...skaiciai);
let min = Math.min(...skaiciai);
let skirtumas = max - min;
console.log(`${skaiciai}`);
console.log(`Skirtumas tarp didziausio ir maziausio kiekio: ${skirtumas}`);
