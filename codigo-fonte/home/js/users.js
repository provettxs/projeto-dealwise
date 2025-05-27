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

localStorage.removeItem("users");

registerUser("Gabriel", "paocomovo");
registerUser("Diogo", "granola123");
registerUser("Leandro", "!bolacha");
registerUser("Enzo", "batatinhafrita");
registerUser("Paulo", "acerola567");
registerUser("Tayna", "pipoquinhadoce");