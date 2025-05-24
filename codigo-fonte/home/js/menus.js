// Elementos gerais
const registerMenu = document.getElementById("register-menu");
const loginMenu = document.getElementById("login-menu");
const overlay = document.getElementById("overlay");
const loginRedirect = document.getElementById("login-redirect");
const registerRedirect = document.getElementById("register-redirect");
const loginButton = document.getElementById("login-btn");
const passwordButton = document.getElementById("show-password");

// Função utilitária para verificar se algum menu está aberto
function isMenuOpen() {
  return registerMenu.classList.contains("show") || loginMenu.classList.contains("show");
}

// Clique no overlay para fechar menus
overlay.addEventListener("click", () => {

  registerMenu.classList.remove("show");
  loginMenu.classList.remove("show");
  overlay.classList.remove("show");

});

// Abrir menu de login
loginButton.addEventListener("click", (event) => {

  event.stopPropagation();

  const isOpen = loginMenu.classList.toggle("show");
  overlay.classList.toggle("show", isOpen);

});

// Redirecionar de registro para login
loginRedirect.addEventListener("click", (event) => {

  event.preventDefault();

  registerMenu.classList.remove("show");

  setTimeout(() => {
    loginMenu.classList.add("show");
    overlay.classList.add("show");
  }, 500);

});

// Redirecionar de login para registro
registerRedirect.addEventListener("click", (event) => {

  event.stopPropagation();

  loginMenu.classList.remove("show");

  setTimeout(() => {
    registerMenu.classList.add("show");
    overlay.classList.add("show");
  }, 500);

});

// Mostrar/ocultar senha
passwordButton.addEventListener("click", (event) => {

  event.stopPropagation();
  const passwordInput = document.getElementById("password-input");

  if (passwordInput.type === "password") {

    passwordButton.classList.replace("fi-sr-lock", "fi-sr-eye");
    passwordInput.type = "text";

  } else {

    passwordButton.classList.replace("fi-sr-eye", "fi-sr-lock");
    passwordInput.type = "password";

  }

});