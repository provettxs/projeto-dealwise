// variáveis referentes aos elementos
const menuButton = document.getElementById("menu-btn");
const sidebarMenu = document.getElementById("sidebar-menu");

// adiciona um evento de clique no botão para tornar a sidebar visível
menuButton.addEventListener("click", (event) => {

  event.stopPropagation();
  sidebarMenu.classList.toggle("show");

});

// adiciona um evento de clique no documento para ocultar a sidebar ao clicar fora dela
document.addEventListener("click", (event) => {

  if (!sidebarMenu.contains(event.target)) {
    sidebarMenu.classList.remove("show");
  }

});