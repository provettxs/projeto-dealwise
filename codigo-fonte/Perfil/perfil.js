document
  .getElementById("avatarInput")
  .addEventListener("change", function (event) {
    const reader = new FileReader();
    reader.onload = function (e) {
      document.getElementById("avatarPreview").src = e.target.result;
    };
    reader.readAsDataURL(event.target.files[0]);
  });

document.addEventListener("DOMContentLoaded", function () {
  const usuario = JSON.parse(localStorage.getItem("perfilUsuario")) || {};

  document.getElementById("nome-completo").value = usuario.nome || "";
  document.getElementById("endereco").value = usuario.endereco || "";
  document.getElementById("email").value = usuario.email || "";
  document.getElementById("telefone").value = usuario.telefone || "";
  document.getElementById("sexo").value = usuario.sexo || "";
});

// Salvar os dados no localStorage
document.getElementById("perfilForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const usuario = {
    nome: document.getElementById("nome-completo").value.trim(),
    endereco: document.getElementById("endereco").value.trim(),
    email: document.getElementById("email").value.trim(),
    telefone: document.getElementById("telefone").value.trim(),
    sexo: document.getElementById("sexo").value.trim(),
  };

  if (!usuario.email.includes("@")) {
    alert("Por favor, insira um e-mail válido!");
    return;
  }

  localStorage.setItem("perfilUsuario", JSON.stringify(usuario));
  alert("Perfil salvo com sucesso!");

  window.location.href = "../home/index.html";
});

document
  .getElementById("avatarInput")
  .addEventListener("change", function (event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      const imageBase64 = e.target.result;
      document.getElementById("avatarPreview").src = imageBase64;
      localStorage.setItem("perfilImagem", imageBase64);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  });

document.addEventListener("DOMContentLoaded", function () {
  const savedImage = localStorage.getItem("perfilImagem");
  if (savedImage) {
    document.getElementById("avatarPreview").src = savedImage;
  }
});

document.getElementById("btnVoltar").addEventListener("click", function () {
  window.location.href = "../home/index.html"; 
});