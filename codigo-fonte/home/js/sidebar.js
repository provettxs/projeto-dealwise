const menuButton = document.getElementById("menu-btn");
const sidebarMenu = document.getElementById("sidebar-menu");

menuButton.addEventListener("click", (event) => {

  event.stopPropagation();
  sidebarMenu.classList.toggle("show");

});

document.addEventListener("click", (event) => {

  const overlay = document.getElementById("overlay");

  const loginMenu = document.getElementById("login-menu");
  const registerMenu = document.getElementById("register-menu");
  const businessMenu = document.getElementById("business-menu");
  const businessRegisterMenu = document.getElementById("business-register");

  if (overlay.contains(event.target) || loginMenu.contains(event.target) || registerMenu.contains(event.target) || businessMenu.contains(event.target) || businessRegisterMenu.contains(event.target)) {
    return;
  }

  if (!sidebarMenu.contains(event.target) && !loginMenu.classList.contains("show") && !registerMenu.classList.contains("show") && !businessMenu.classList.contains("show") && !businessRegisterMenu.classList.contains("show")) {
    sidebarMenu.classList.remove("show");
  }

});


document.getElementById('conta-btn').addEventListener('click', function () {
    window.location.href = '../Perfil/index.html';
});