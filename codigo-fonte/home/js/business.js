function fetchBusinesses() {

    const data = localStorage.getItem("businesses");

    if (data) {
        return JSON.parse(data);
    }

    return [];

}

function checkBusinessExistence(cnpj) {

    const businesses = fetchBusinesses();

    for (let i = 0; i < businesses.length; i++) {

        if (businesses[i].cnpj === cnpj) {
            return true;
        }
    }

    return false;

}

function validateBusinessPassword(cnpj, password) {

    const businesses = fetchBusinesses();

    for (let i = 0; i < businesses.length; i++) {

        if (businesses[i].cnpj === cnpj) {
            return businesses[i].senha === password;
        }
    }

    return false;

}

function registerBusiness(name, cnpj, password) {

    const businesses = fetchBusinesses();

    if (checkBusinessExistence(cnpj)) {
        return;
    }

    businesses.push({
        name: name,
        cnpj: cnpj,
        password: password
    });

    localStorage.setItem("businesses", JSON.stringify(businesses));

}

function setCurrentBusiness(cnpj) {

    const businesses = fetchBusinesses();
    const business = businesses.find(b => b.cnpj === cnpj);

    if (business) {
        localStorage.setItem("current_business", JSON.stringify(business));
    }

}

function getCurrentBusiness() {

    const data = localStorage.getItem("current_business");

    if (data) {
        return JSON.parse(data);
    }

    return null;

}

document.addEventListener("DOMContentLoaded", () => {
  registerBusiness("Flávio Pneus", "12345678901234", "flaviopneus10");
})