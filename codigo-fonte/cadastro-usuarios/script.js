
const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const passwordconfirmation = document.getElementById("password_confirmation");

form.addEventListener("submit" , (event) => {
    event.preventDefault();

    checkForm();
})

username.addEventListener("blur", () => {
    checkInputUsername();
})

email.addEventListener("blur", () => {
    checkInputEmail();
})

password.addEventListener("blur", () => {
    checkInputPassword();
})

password_confirmation.addEventListener("blur", () => {
    checkInputPassword_confirmation();
})

function checkInputUsername(){
    const usernameValue = username.value;

    if(usernameValue === ""){
        errorInput(username, "Preencha um Nome do Usuário!")
    }else{
        const formItem = username.parentElement;
        formItem.className = "form-content"
    }
}

function checkInputEmail(){
    const emailValue = email.value;

    if(emailValue === ""){
        errorInput(email, "O email é obrigatório!")
    }else{
        const formItem = email.parentElement;
        formItem.className = "form-content"
    }
}

function checkInputPassword(){
    const passwordValue = password.value;

    if(passwordValue === ""){
        errorInput(password, "A senha é obrigatória.")
    }else if(passwordValue.length < 8){
        errorInput(password, "A senha deve conter no mínimo 8 caracteres.")
    }else{
        const formItem = password.parentElement;
        formItem.className = "form-content"
    }

}

function checkInputPassword_confirmation(){
    const passwordValue = password.value;
    const password_confirmationValue = password_confirmation.Value;

    if(password_confirmationValue === ""){
        errorInput(password_confirmation, "A confirmação de senha é obrigatória.")
    }else if(password_confirmationValue !== passwordValue){
        errorInput(password_confirmation, "As senhas não são iguais.")
    }else{
        const formItem = password_confirmation.parentElement;
        formItem.className = "form-constent"
    }
}

function checkForm(){
    checkInputUsername();
    checkInputEmail();
    checkInputPassword();
    checkInputPassword_confirmation();

    const formItems = form.querySelectorAll(".form-content")

    const isValid = [...formItems].every( (item) => { 
        return item.className === "form-content"  
    });

    if(isValid){
      alert("Cadastrado com Sucesso!")  
    }

}
    


function errorInput(input, message){
    const formItem = input.parentElement;
    const textMessage = formItem.querySelector("a")

    textMessage.innerText = message;

    formItem.className = "form-content error"
}
    
