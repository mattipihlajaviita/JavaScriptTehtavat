/*Write a program that prompts for three integers. The program prints
the sum, product and average of the numbers to the HTML document. (3p)*/

'use strict'
//pyydetään käyttäjältä 3 numeroa prompt ikkunalla
const number1Str = prompt('Anna ensimmäinen numero');
const number2Str = prompt('Anna toinen numero');
const number3Str = prompt('Anna kolmas numero');

//vaihdetaan stringit numeroiksi
const number1 = parseInt(number1Str);
const number2 = parseInt(number2Str);
const number3 = parseInt(number3Str);

//lasketaan numeroiden summa, tulo ja keski-arvo
let sum = number1 + number2 + number3
let product = number1 * number2 * number3
let average = (number1 + number2 + number3) / 3

//tulostetaan käyttäjän antamat numerot HTML:ään
document.getElementById('numbers').textContent =
    'Antamasi numerot: ' + number1 + ', ' + number2 + ', ' + number3;

//tulostetaan laskutoimitukset HTML:ään
document.getElementById('sum').textContent = 'Summa: ' + sum;
document.getElementById('product').textContent = 'Tulo: ' + product;
document.getElementById('average').textContent = 'Keski-arvo: ' + average;



