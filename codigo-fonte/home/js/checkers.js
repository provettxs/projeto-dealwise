const accessButton = document.getElementById("access-btn");
const registerButton = document.getElementById("register-btn");
const businessAcessButton = document.getElementById("business-access-btn");
const businessRegisterButton = document.getElementById("business-register-btn");

accessButton.addEventListener("click", (event) => {

    event.stopPropagation();
    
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
    updateGreeting();

    loginButton.style.display = "none";
    leaveButton.style.display = "flex";

});

registerButton.addEventListener("click", (event) => {

    event.stopPropagation();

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
        displayMessage("error", "Senha muito curta.");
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
    updateGreeting();

    loginButton.style.display = "none";
    leaveButton.style.display = "flex";

});

businessAcessButton.addEventListener("click", (event) => {

    event.stopPropagation();

    const cnpjInput = document.querySelector("#business-menu form .cnpj-input");
    const passwordInput = document.querySelector("#business-menu form .password-input");

    if (!cnpjInput.value) {
        displayMessage("error", "CNPJ não inserido.");
        return;
    }

    if (!passwordInput.value) {
        displayMessage("error", "A senha não foi inserida.");
        return;
    }

    const businessExistance = checkBusinessExistence(cnpjInput.value);

    if (!businessExistance) {
        displayMessage("error", "Este CNPJ não está cadastrado.");
        return;
    }

    const correctPassword = validateBusinessPassword(cnpjInput.value, passwordInput.value);

    if (!correctPassword) {
        displayMessage("error", "A senha inserida está incorreta.");
        return;
    }

    const businesses = fetchBusinesses();
    const business = businesses.find(b => b.cnpj === cnpjInput.value);

    const businessMenu = document.getElementById("business-menu");

    businessMenu.classList.remove("show");
    overlay.classList.remove("show");

    displayMessage("success", `Boas-vindas ${business.name}!`);
    setCurrentBusiness(cnpjInput.value);
    updateGreeting();

    loginButton.style.display = "none";
    leaveButton.style.display = "flex";

});

businessRegisterButton.addEventListener("click", (event) => {

    event.stopPropagation();

    const nameInput = document.querySelector("#business-register form .name-input");
    const cnpjInput = document.querySelector("#business-register form .cnpj-input");
    const passwordInput = document.querySelector("#business-register form .password-input");
    const confirmationInput = document.querySelector("#business-register form .confirmation-input");

    if (!nameInput.value) {
        displayMessage("error", "Nome da empresa não inserido.");
        return;
    }

    if (!cnpjInput.value) {
        displayMessage("error", "CNPJ não inserido.");
        return;
    }

    if (!passwordInput.value) {
        displayMessage("error", "A senha não foi inserida.");
        return;
    }

    const formattedCnpj = cnpjInput.value.replace(/[^\d]/g, "");

    if (formattedCnpj.length !== 14) {
        displayMessage("error", "O CNPJ deve conter 14 dígitos.");
        return;
    }

    if (!/^\d+$/.test(formattedCnpj)) {
        displayMessage("error", "O CNPJ deve conter apenas números.");
        return;
    }

    if (passwordInput.value.length < 8) {
        displayMessage("error", "Senha muito curta.");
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

    if (checkBusinessExistence(formattedCnpj)) {
        displayMessage("error", "Este CNPJ já está cadastrado.");
        return;
    }

    registerBusiness(nameInput.value, formattedCnpj, passwordInput.value);

    const check = checkBusinessExistence(formattedCnpj);

    if (!check) {
        displayMessage("error", "Ocorreu um erro inesperado.");
        return;
    }

    const registerMenu = document.getElementById("business-register-menu");

    registerMenu.classList.remove("show");
    overlay.classList.remove("show");

    displayMessage("success", `Empresa ${nameInput.value} registrada com sucesso!`);
    setCurrentBusiness(formattedCnpj);
    updateGreeting();

    const loginButton = document.getElementById("login-btn");
    const leaveButton = document.getElementById("leave-btn");

    loginButton.style.display = "none";
    leaveButton.style.display = "flex";

});

function updateGreeting() {

    const greeting = document.getElementById("greeting");
    const user = getCurrentUser();
    const business = getCurrentBusiness();

    if (business && business.name) {
        greeting.textContent = `Olá, ${business.name}!`;
        loginButton.style.display = "none";
        leaveButton.style.display = "flex";
        return;
    }

    if (user && user.user) {
        greeting.textContent = `Olá, ${user.user}!`;
        loginButton.style.display = "none";
        leaveButton.style.display = "flex";
        return;
    }

    greeting.textContent = "Entre ou cadastre-se";
    loginButton.style.display = "flex";
    leaveButton.style.display = "none";

}

document.addEventListener("DOMContentLoaded", () => {
    updateGreeting();
});