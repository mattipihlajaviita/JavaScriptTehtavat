'use strict'

//Haetaan HTML-elementit
const searchForm = document.querySelector('#searchForm')
const resultsArea = document.querySelector('#results')

    // asetetaan eventListener
    searchForm.addEventListener('submit', async function(evt) {

        //estetään oletustoiminto
        evt.preventDefault()

    //haetaan käyttäjän syöttämä input (hakusana)
    const valueInput = document.querySelector('#query').value;

        //tyhjennetään edelliset haut
        resultsArea.innerHTML = '';

        try {

            //tehdään haku API-osoitteeseen. (await pysäyttää koodin, kunnes palvelin vastaa jotain)
            const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${valueInput}`);

            //jos haku epäonnistuu, tulostetaan error konsoliin
            if (!response.ok) throw new Error('Haku epäonnistui');

            // muutetaan raakadata json muotoon
            const data = await response.json();

            //käydään kaikki vitsit läpi result taulukosta
            for (let i = 0; i < data.result.length; i++) {

                //haetaan yksi vitsi kerrallaan i-indexin avulla
                const jokeData = data.result[i];

                //luodaan uudet html-elementit
                const article = document.createElement('article');
                const p = document.createElement('p');

                //asetetaan vitsit p-elementin sisälle numerojärjestyksessä
                p.textContent = (i + 1) + ". " + jokeData.value;

                //liitetään p-elementti article elementin lapseksi
                article.appendChild(p)

                //liitetään valmis article-kokonaisuus sivulla näkyvään resultsArea-alueeseen
                resultsArea.appendChild(article)

            }
        } catch (error) {
            console.log(error.message);
        }

});
