/*Write a program that asks for the names of six dogs. The program prints
dog names to unordered list <ul> in reverse alphabetical order. (2p)
*/
'use strict';

//tehdään lista koirien nimille
let dogNames = [];

//pyydetään käyttäjää lisäämään 6 koiran nimeä
for (let i = 0; i <6; i++) {
    const dogName = prompt(`What's the name of the dog number ${i+1}?`);
    //lisätään nimet listaan
    dogNames.push(dogName)
}
//laitetaan listan nimet aakkosjärjestykseen
dogNames.sort()
//laitetaan listan nimet päinvastaiseen järjestykseen
dogNames.reverse()

const listaElementti = document.getElementById("dogNames");

for (let i = 0; i < dogNames.length; i++) {
    const listaKohta = document.createElement("li");
    listaKohta.textContent = dogNames[i];
    listaElementti.appendChild(listaKohta);
}
console.log(dogNames)