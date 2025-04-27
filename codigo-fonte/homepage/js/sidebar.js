// variáveis referentes aos elementos
const button = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar-menu");

// adiciona um evento de clique no botão para tornar a sidebar visível
button.addEventListener("click", (event) => {
  event.stopPropagation();
  sidebar.classList.toggle("show");
});

// adiciona um evento na sidebar para ocultá-la automaticamente ao sair com o cursor
sidebar.addEventListener("mouseleave", () => {
  sidebar.classList.remove("show");
});

// adiciona um evento de clique no documento para ocultar a sidebar ao clicar fora dela
document.addEventListener("click", (event) => {
  if (!sidebar.contains(event.target) && event.target !== button) {
    sidebar.classList.remove("show");
  }
});