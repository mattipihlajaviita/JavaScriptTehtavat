// Write a program that rolls user defined number of dice and displays
// the sum of the results of the dice rolls.(2p)

'use strict'

// Kysytään käyttäjältä montako noppaa heitetään
const diceAmount = parseInt(prompt('Kuinka montaa noppaa haluat heittää?'));

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

let sum = 0;

// heitetään noppia käyttäjän antama määrä
for (let i = 0; i < diceAmount; i++) {
    const roll = getRandomInt(6) +1;
    sum += roll;
}

// tulostetaan noppien summa HTML:ään
document.getElementById('result').textContent =
    `Heitit yhteensä ${diceAmount} noppaa, ja niiden silmälukujen summaksi tuli ${sum}.`;


