const accessButton = document.getElementById("access-btn");
const registerButton = document.getElementById("register-btn");

accessButton.addEventListener("click", () => {

    const nameInput = document.querySelector("#login-menu form .name-input");
    const passwordInput = document.querySelector("#login-menu form .password-input");

    if (!nameInput.value) {
        displayMessage("error", "Nome de usuário não inserido.");
        return;
    }

    if (!passwordInput.value) {
        displayMessage("error", "A senha não foi inserida.");
        return;
    }

    const userExistance = checkExistance(nameInput.value);

    if (!userExistance) {
        displayMessage("error", "Este usuário não existe.");
        return;
    }

    const correctPassword = validatePassword(nameInput.value, passwordInput.value);

    if (!correctPassword) {
        displayMessage("error", "A senha inserida está incorreta.");
        return;
    }

    const loginMenu = document.getElementById("login-menu");

    loginMenu.classList.remove("show");
    overlay.classList.remove("show");

    displayMessage("success", `Seja bem-vindo(a) ${nameInput.value}!`);
    setCurrentUser(nameInput.value);
    window.location.href = "https://icei-puc-minas-pmv-ads.github.io/pmv-ads-2025-1-e1-proj-web-t9-pmv-ads-2025-1-e1-proj-dealwise/codigo-fonte/home/index.html";

});


registerButton.addEventListener("click", () => {

    const nameInput = document.querySelector("#register-menu form .name-input");
    const passwordInput = document.querySelector("#register-menu form .password-input");
    const confirmationInput = document.querySelector("#register-menu form .confirmation-input");

    if (!nameInput.value) {
        displayMessage("error", "Nome de usuário não inserido.");
        return;
    }

    if (!passwordInput.value) {
        displayMessage("error", "A senha não foi inserida.");
        return;
    }

    if (passwordInput.value.length < 8) {
        displayMessage("error", "A senha deve conter ao menos 8 dígitos.");
        return;
    }

    if (!confirmationInput.value) {
        displayMessage("error", "Confirmação da senha não inserida.");
        return;
    }

    if (passwordInput.value !== confirmationInput.value) {
        displayMessage("error", "As senhas não coincidem.");
        return;
    }

    const userExistance = checkExistance(nameInput.value);

    if (userExistance) {
        displayMessage("error", "Este usuário já existe.");
        return;
    }

    registerUser(nameInput.value, passwordInput.value);

    const check = checkExistance(nameInput.value);

    if (!check) {
        displayMessage("error", "Ocorreu um erro inesperado.");
        return;
    }
    const registerMenu = document.getElementById("register-menu");

    registerMenu.classList.remove("show");
    overlay.classList.remove("show");

    displayMessage("success", `Seja bem-vindo(a) ${nameInput.value}`);
    setCurrentUser(nameInput.value);
});