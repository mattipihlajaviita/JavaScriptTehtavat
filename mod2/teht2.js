/*Write a program that asks the user for the number of participants.
After this, the program asks for the names of all participants.
Finally, the program prints the names of the participants on the web page
in an ordered list (<ol>) in alphabetical order. (2p) */

'use strict';

let participants = [];

const participantsAmount = parseInt(prompt('Number of participants'))

for (let i=0; i < participantsAmount; i++) {
    const participantName = prompt(`Give name of the participant number ${i+1}: `)
    participants.push(participantName)
}

participants.sort()

const listaElementti = document.getElementById("osallistujat");

for (let i = 0; i < participants.length; i++) {
    const listaKohta = document.createElement("li");
    listaKohta.textContent = participants[i];
    listaElementti.appendChild(listaKohta);
}

console.log(participants)
