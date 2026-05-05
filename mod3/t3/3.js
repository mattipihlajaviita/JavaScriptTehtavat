'use strict';

const div = document.querySelector('#target');
const names = ['John', 'Paul', 'Jones'];

let htmlSisalto = '';

for (let name of names) {
    htmlSisalto += `<li>${name}</li>`
}

div.innerHTML = htmlSisalto;



