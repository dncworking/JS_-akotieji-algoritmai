"use strict";

let m = Number(prompt("Kiek sveria varle?(gramais)"));
let n = Number(prompt("Kiek varliu morima stebeti?"));
let svoris = m * n;
if (svoris >= 5000) {
  console.log("Varliu stebejimui pakanka");
} else {
  console.log("Varliu stebejimui per mazai");
}
