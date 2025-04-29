function validarFormulario() {
    let email = document.getElementById("email").value;
    let senha = document.getElementById("password").value;
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        alert("Por favor, insira um e-mail válido!");
        return false;
    }
    
    if (senha.length < 8) {
        alert("A senha deve ter pelo menos 8 caracteres!");
        return false;
    }

    return true;
}
