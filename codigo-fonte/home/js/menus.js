const loginMenu = document.getElementById("login-menu");
const registerMenu = document.getElementById("register-menu");
const businessMenu = document.getElementById("business-menu");
const businessRegister = document.getElementById("business-register")
const overlay = document.getElementById("overlay");
const loginButton = document.getElementById("login-btn");
const leaveButton = document.getElementById("leave-btn");
const businessButton = document.getElementById("business-btn");
const loginRedirect = document.getElementById("login-redirect");
const registerRedirect = document.getElementById("register-redirect");
const businessRegisterRedirect = document.getElementById("register-business-redirect")
const businessLoginRedirect = document.getElementById("login-business-redirect")
const passwordButtons = document.querySelectorAll(".show-password");

function isMenuOpen() {
  return loginMenu.classList.contains("show") || registerMenu.classList.contains("show") || businessMenu.classList.contains("show");
}

overlay.addEventListener("click", () => {

  loginMenu.classList.remove("show");
  registerMenu.classList.remove("show");
  businessMenu.classList.remove("show");
  businessRegister.classList.remove("show");
  overlay.classList.remove("show")

});


loginButton.addEventListener("click", (event) => {

  event.stopPropagation();

  const isOpen = loginMenu.classList.toggle("show");
  overlay.classList.toggle("show", isOpen);

});

leaveButton.addEventListener("click", (event) => {

    event.stopPropagation();

    localStorage.removeItem("perfilUsuario");
    localStorage.removeItem("perfilImagem");
    localStorage.removeItem("current_user");
    localStorage.removeItem("current_business")

    loginButton.style.display = "flex";
    leaveButton.style.display = "none";

    location.reload();

})

loginRedirect.addEventListener("click", (event) => {

  event.preventDefault();

  registerMenu.classList.remove("show");

  setTimeout(() => {
    loginMenu.classList.add("show");
    overlay.classList.add("show");
  }, 500);

});


registerRedirect.addEventListener("click", (event) => {

  event.stopPropagation();

  loginMenu.classList.remove("show");

  setTimeout(() => {
    registerMenu.classList.add("show");
    overlay.classList.add("show");
  }, 500);

});


passwordButtons.forEach(button => {

  button.addEventListener("click", (event) => {

    event.stopPropagation();

    const form = button.closest("form");
    const passwordInput = form.querySelector(".password-input");

    if (passwordInput.type === "password") {
      button.classList.replace("fi-sr-lock", "fi-sr-eye");
      passwordInput.type = "text";
    } else {
      button.classList.replace("fi-sr-eye", "fi-sr-lock");
      passwordInput.type = "password";
    }

  });

});


businessButton.addEventListener("click", (event) => {

  event.stopPropagation();

  const isOpen = businessMenu.classList.toggle("show");
  overlay.classList.toggle("show", isOpen);

});


businessRegisterRedirect.addEventListener("click", (event) => {

  event.preventDefault();

  businessMenu.classList.remove("show");

  setTimeout(() => {
    businessRegister.classList.add("show");
    overlay.classList.add("show");
  }, 500);

});


businessLoginRedirect.addEventListener("click", (event) => {

  event.preventDefault();

  businessRegister.classList.remove("show");

  setTimeout(() => {
    businessMenu.classList.add("show");
    overlay.classList.add("show");
  }, 500);

});