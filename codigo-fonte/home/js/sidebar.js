// Variáveis referentes aos elementos
const menuButton = document.getElementById("menu-btn");
const sidebarMenu = document.getElementById("sidebar-menu");


// Evento de clique no botão para tornar a sidebar visível
menuButton.addEventListener("click", (event) => {

  event.stopPropagation();
  sidebarMenu.classList.toggle("show");

});


// Evento de clique no documento para ocultar a sidebar ao clicar fora dela
document.addEventListener("click", (event) => {

  const overlay = document.getElementById("overlay");

  if (overlay.contains(event.target)) {
    return;
  }

  const loginMenu = document.getElementById("login-menu");
  const registerMenu = document.getElementById("register-menu");

  if (!sidebarMenu.contains(event.target) && !loginMenu.classList.contains("show") && !registerMenu.classList.contains("show")) {
    sidebarMenu.classList.remove("show");
  }

});