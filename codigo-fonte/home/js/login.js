document.getElementById('access-btn').addEventListener('click', async () => {
    const username = document.querySelector("#login-menu .name-input").value.trim();
    const password = document.querySelector("#login-menu .password-input").value.trim();

    if (!username || !password) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    try {
        const response = await fetch("../json/users.json");
        const users = await response.json();

        const usuarioEncontrado = users.find(u =>
            u.user === username && u.senha === password
        );

        if (usuarioEncontrado) {
            alert('Login bem-sucedido!');
            
        } else {
            alert('Usuário ou senha inválidos.');
        }
    } catch (erro) {
        console.error('Erro ao carregar JSON:', erro);
        alert('Erro ao verificar login. Tente novamente mais tarde.');
    }
});

