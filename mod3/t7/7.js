'use strict'

// etsitään kuva, id = target
const targetElem = document.querySelector('#target');

// etsitään
const triggerElem = document.querySelector('#trigger');

//määrittelee fukntion, joka vaihtaa kuvan sisällön,
//kun hiiri tulee triggerin päälle
function mouseHover() {
    targetElem.src = "img/picB.jpg";
}

//funktio joka vaihtaa takaisin kuvaan picA
function mouseOut() {
    targetElem.src = "img/picA.jpg";
}

//asetetetaan elementille tapahtumankuuntelijat
// tapahtumankuuntelija, kun hiiri tulee triggerin päälle
triggerElem.addEventListener('mouseover', mouseHover);
//tapahtumankuuntelija, kun hiiri menee pois triggeriltä
triggerElem.addEventListener('mouseout', mouseOut);