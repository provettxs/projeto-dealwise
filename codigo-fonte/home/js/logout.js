function logout() {
    localStorage.removeItem('current_user');
    localStorage.removeItem("perfilUsuario");
    localStorage.removeItem("perfilImagem");
    window.location.href = '../home/index.html'
}

document.addEventListener("click", (event) => {
    console.log("Clique detectado:", event.target);
});