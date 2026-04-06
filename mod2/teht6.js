/* Write a function that returns a random dice roll between 1 and 6.
The function should not have any parameters. Write a main program
that rolls the dice until the result is 6. The main program should
print out the result of each roll in an unordered list (<ul>). (2p) */

'use strict';

function diceRoll() {
    return Math.floor(Math.random() * 6) +1;
}

let rolls = [];
let roll = 0;

while (roll !==6) {
    roll = diceRoll();
    rolls.push(roll)
}

const listaElementti = document.getElementById("result");

for (let i = 0; i < rolls.length; i++) {
    const listaKohta = document.createElement("li");
    listaKohta.textContent = rolls[i];
    listaElementti.appendChild(listaKohta);
}
