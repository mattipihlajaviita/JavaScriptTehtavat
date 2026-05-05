'use strict'

const searchForm = document.querySelector('#searchForm')
searchForm.addEventListener('submit', async function(evt){
    evt.preventDefault()

    //haetaan hakusana input kentästä
    const hakusana = document.querySelector('#query').value;

    try {
        //tehdään haku API:iin
        const vastaus = await fetch(`https://api.tvmaze.com/search/shows?q=${hakusana}`);
        const data = await vastaus.json();

        console.log(data);
    } catch (error) {
        console.log(error.message);
    }




});