function fetchUsers() {

    const data = localStorage.getItem("users");

    if (data) {
        return JSON.parse(data);
    }

    return [];

}

function checkExistance(name) {

    const users = fetchUsers();

    for (let i = 0; i < users.length; i++) {

        if (users[i].user.toLowerCase() === name.toLowerCase()) {
            return true;
        }
    }

    return false;

}

function validatePassword(name, password) {

    const users = fetchUsers();

    for (let i = 0; i < users.length; i++) {

        if (users[i].user.toLowerCase() === name.toLowerCase()) {
            return users[i].password === password;

        }
    }

    return false;
}


function registerUser(name, password) {

    const users = fetchUsers();

    users.push({
        user: name,
        password: password,
        favorites: []
    });

    localStorage.setItem("users", JSON.stringify(users));

}

function setCurrentUser(name) {

    const users = fetchUsers();
    const user = users.find(u => u.user === name);

    if (user) {
        localStorage.setItem("current_user", JSON.stringify(user));
    }

}

function atualizarSaudacao() {
    const userString = localStorage.getItem("current_user");

    if (userString) {
        try {
            const user = JSON.parse(userString);
            const nome = user.user || "usuário";
            document.getElementById("greeting").textContent = `Olá, ${nome}`;
        } catch (e) {
            console.error("Erro ao ler o usuário:", e);
            document.getElementById("greeting").textContent = "Olá";
        }
    } else {
        document.getElementById("greeting").textContent = "Olá";
    }
}

atualizarSaudacao();

localStorage.removeItem("users");

registerUser("Gabriel", "paocomovo");
registerUser("Diogo", "granola123");
registerUser("Leandro", "!bolacha");
registerUser("Enzo", "batatinhafrita");
registerUser("Paulo", "acerola567");
registerUser("Tayna", "pipoquinhadoce");