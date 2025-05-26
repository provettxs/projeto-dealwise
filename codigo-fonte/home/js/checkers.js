const accessButton = document.getElementById("access-btn")
const registerButton = document.getElementById("register-btn")

accessButton.addEventListener("click", () => {

    const nameInput = document.querySelector("#login-menu form .name-input");
    const passwordInput = document.querySelector("#login-menu form .password-input");

    if (!nameInput.value) {
        alert("n tem nome");
        return;
    }

    if (!passwordInput.value) {
        alert("n tem senha");
        return;
    }

})

registerButton.addEventListener("click", () => {

    const nameInput = document.querySelector("#register-menu form .name-input");
    const passwordInput = document.querySelector("#register-menu form .password-input");
    const confirmationInput = document.querySelector("#register-menu form .confirmation-input");

    if (!nameInput.value) {
        alert("n tem nome");
        return;
    }

    if (!passwordInput.value) {
        alert("n tem senha");
        return;
    }

    if (!confirmationInput.value) {
        alert("a confirmação n é igual a senha.");
        return;
    }

    if (!(passwordInput === confirmationInput)) {
        alert("as senhas n são iguais");
        return;
    }

})