function logout() {
    localStorage.removeItem('current_user');
    window.location.href = '../home/index.html'
}

document.addEventListener("click", (event) => {
    console.log("Clique detectado:", event.target);
});

document.getElementById("business-redirect").addEventListener("click", function() {
    window.location.href = "../cadastro-empresas/index.html";
});

document.querySelectorAll(".fi.fi-sr-user").forEach(element => {
    element.addEventListener("click", function() {
        window.location.href = "../Perfil/index.html";
    });
});