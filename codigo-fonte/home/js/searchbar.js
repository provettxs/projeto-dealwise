// variáveis importantes
const searchBar = document.querySelector(".search-bar");
const phrases = ["Notebook", "Tênis esportivo", "Smartphone", "Camisa do Corinthians"];

// variáveis relacionadas aos indíces
let currentPhrase = 0;
let currentChar = 0;

// função responsável por digitar no placeholder da searchbar
function type() {

    if (currentChar <= phrases[currentPhrase].length) {
        searchBar.setAttribute("placeholder", phrases[currentPhrase].substring(0, currentChar));
        currentChar++;
        setTimeout(type, 60);
    } else {
        setTimeout(erase, 1000);
    }

}

// função responsável por apagar o conteúdo do placeholder da searchbar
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

// faz com que a função seja executada
type();