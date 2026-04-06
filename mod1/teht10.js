/*Make a program that asks the user for the number of dice and the sum of the
 eye numbers of interest to the user. The purpose of your program is now to
 find out with what probability the number of dice given by the user produces
 the sum of the number of eyes given by the user. For example, if the user
 enters 3 as the number of dice and 17 as the sum of the eyes, the program
 calculates the probability that the sum of the three dice's eye numbers is 17. (5p)

Solve the problem by simulating: Have the program roll a given number of dice
in a for-loop (e.g. 10,000 times) and calculate what proportion of the repetitions
produced the sum of eye numbers of interest to the user.

Print the result on the HTML document:*/
'use strict'

const diceAmount = parseInt(prompt('Number of dice'));
const sumDice = parseInt(prompt('Sum of the number of eyes'));

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

const simulations = 10000;
let succesfulRolls = 0;

for (let j = 0; j < simulations; j++) {
    let sum = 0;

    // heitetään noppia käyttäjän antama määrä
    for (let i = 0; i < diceAmount; i++) {
        sum += getRandomInt(6) + 1;
    }
    if (sum === sumDice) {
        succesfulRolls++;
    }
}

const probability = succesfulRolls / simulations * 100;

console.log(simulations)
console.log(succesfulRolls)
console.log(probability)

document.getElementById('result').textContent =
    `Probability to get sum ${sumDice} with ${diceAmount} dice is ${probability.toFixed(2)}%.`;