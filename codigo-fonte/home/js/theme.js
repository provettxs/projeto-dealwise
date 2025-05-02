// variáveis referentes aos elementos
const themeButton = document.getElementById("theme-btn");
const logo = document.querySelector(".logo");

// variável responsável por determinar o tema
let currentTheme = "dark";

// adiciona um evento de clique no botão para alterar o tema da página
themeButton.addEventListener("click", () => {

    if (currentTheme === "dark") {

        currentTheme = "light";
        themeButton.innerHTML = "<i class='fi fi-sr-moon'></i>Tema escuro";
        logo.src = "../img/black_logo.png";

        document.documentElement.style.setProperty("--dark-grey", "#f0f0f0");
        document.documentElement.style.setProperty("--default-grey", "#e0e0e0");
        document.documentElement.style.setProperty("--light-grey", "#b0b0b0");
        document.documentElement.style.setProperty("--white", "#000000");
        document.documentElement.style.setProperty("--black", "#FFFFFF");
        document.documentElement.style.setProperty("--dark-purple", "#6800CF");
        document.documentElement.style.setProperty("--default-purple", "#7E00FF");
        document.documentElement.style.setProperty("--light-purple", "#A357F0");

    } else {

        currentTheme = "dark";
        themeButton.innerHTML = "<i class='fi fi-sr-sun'></i>Tema claro";
        logo.src = "../img/standard_logo.png";

        document.documentElement.style.setProperty("--dark-grey", "#1A1A1B");
        document.documentElement.style.setProperty("--default-grey", "#1E1E1E");
        document.documentElement.style.setProperty("--light-grey", "#575757");
        document.documentElement.style.setProperty("--white", "#FFFFFF");
        document.documentElement.style.setProperty("--black", "#000000");
        document.documentElement.style.setProperty("--dark-purple", "#6800CF");
        document.documentElement.style.setProperty("--default-purple", "#7E00FF");
        document.documentElement.style.setProperty("--light-purple", "#A357F0");

    }
});