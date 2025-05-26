import { promises as fs } from "fs";

async function fetchUsers() {

    const data = await fs.readFile("../json/users.json", "utf8");
    return JSON.parse(data);

}

async function checkExistance(name) {

    const users = await fetchUsers();

    for (const user of users) {
        if (user.user.toLowerCase() === name.toLowerCase()) {
            return true;
        }
    }

    return false;

}

async function validatePassword(name, password) {

    const users = await fetchUsers();

    for (const user of users) {
        if (user.user.toLowerCase() === name.toLowerCase()) {
            return user.password === password;
        }
    }

    return false;

}

async function registerUser(name, password) {
    const data = JSON.parse(await fs.readFile("./json/users.json", "utf8"));
    data.push({ user: name, password: password, favorites: [] });
    await fs.writeFile("./json/users.json", JSON.stringify(data, null, 4));
}