const searchBar = document.querySelector(".search-bar");

const phrases = ["Notebook", "Tênis esportivo", "Smartphone", "Camisa do Corinthians"];
let currentPhrase = 0;
let currentChar = 0;

function type() {

    if (currentChar <= phrases[currentPhrase].length) {

        searchBar.setAttribute("placeholder", phrases[currentPhrase].substring(0, currentChar));
        currentChar++;
        setTimeout(type, 60);

    } else {

        setTimeout(erase, 1000);

    }

}

function erase() {

    if (currentChar >= 0) {

        searchBar.setAttribute("placeholder", phrases[currentPhrase].substring(0, currentChar));
        currentChar--;
        setTimeout(erase, 50);

    } else {

        currentPhrase = (currentPhrase + 1) % phrases.length;
        setTimeout(type, 250);

    }

}

type();