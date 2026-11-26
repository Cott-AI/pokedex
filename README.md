# Pokédex – React-sovellus

Interaktiivinen Pokédex-verkkosovellus, joka hakee ja esittää Pokémon-tietoja reaaliaikaisesti [PokéAPI](https://pokeapi.co/)-rajapinnasta. Projekti on toteutettu osana ohjelmistokehittäjäopintoja ja viety omaan itsenäiseen portfolio-repositorioonsa.

🔗 **Live Demo:** [Avaa sovellus Vercelissä](https://[OMA-VERCEL-OSOITE].vercel.app)  
📁 **Portfolio:** [Cott-AI / ohjelmointi-portfolio](https://github.com/Cott-AI/ohjelmointi-portfolio)

---

## Ominaisuudet

* **Pokémon-listaus ja selaus:** Hakee Pokémonien perustiedot, kuvat ja tyypit rajapinnasta.
* **Haku ja suodatus:** Mahdollistaa Pokémonien etsimisen nimen tai numeron perusteella.
* **Yksityiskohtainen näkymä:** Näyttää valitun Pokémonin tarkemmat tilastot (HP, Attack, Defense jne.), pituuden, painon ja kyvyt.
* **Responsiivinen käyttöliittymä:** Toimii sujuvasti sekä tietokoneella että mobiililaitteilla.

---

## Käytetyt teknologiat

* **Frontend:** React, JavaScript (ES6+), HTML5, CSS3
* **Kehitysympäristö & paketoija:** Vite
* **Rajapinta:** [PokéAPI (REST API)](https://pokeapi.co/)
* **Julkaisu:** Vercel

---

## Projektin rakenne

```text
pokedex/
├── public/          # Staattiset tiedostot
├── src/             # React-komponentit, tyylit ja logiikka
├── index.html       # Sovelluksen juurisivu
├── package.json     # Riippuvuudet ja skriptit
└── vite.config.js   # Vite-asetukset
