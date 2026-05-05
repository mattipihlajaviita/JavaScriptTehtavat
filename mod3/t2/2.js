'use strict'

const div = document.querySelector('#target');

// luodaan eka li-elementti
const eka = document.createElement("li");
eka.textContent = 'First item';
//lisätään luotu li-elementti div elementin lapseksi
div.appendChild(eka);

// luodaan toka li-elementti
const toka = document.createElement("li");
toka.textContent = 'Second item';
//lisätään luokka "my-item" tokan elementtiin
toka.classList.add('my-item');
//lisätään luotu li-elementti div elementin lapseksi
div.appendChild(toka);

// luodaan kolmas li-elementti
const kolmas = document.createElement("li");
kolmas.textContent = 'Third item';
//lisätään luotu li-elementti div elementin lapseksi
div.appendChild(kolmas);

