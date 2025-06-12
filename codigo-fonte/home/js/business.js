document.getElementById("business-access-btn").addEventListener("click", () => {
    const cnpj = document.querySelector(".cnpj-input").value.trim();
    const password = document.querySelector(".password-input").value.trim();

    if (!checkBusinessExistence(cnpj)) {
        alert("CNPJ não encontrado.");
        return;
    }

   
    window.location.href = "../produtos/produto.html";
});

function fetchBusinesses() {

    const data = localStorage.getItem("businesses");

    if (data) {
        return JSON.parse(data);
    }

    return [];

}

function checkBusinessExistence(cnpj) {

    let businesses = fetchBusinesses();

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
            return businesses[i].password === password;
        }
    }

    return false;

}

function registerBusiness(name, cnpj, password) {

    let businesses = fetchBusinesses();
    
    businesses.push({
        name: name,
        cnpj: cnpj,
        password: password
    });

    localStorage.setItem("businesses", JSON.stringify(businesses));

}

function setCurrentBusiness(cnpj) {

    let businesses = fetchBusinesses();
    let business = businesses.find(b => b.cnpj === cnpj);

    if (business) {
        localStorage.setItem("current_business", JSON.stringify(business));
    }

}

function getCurrentBusiness() {

    let data = localStorage.getItem("current_business");

    if (data) {
        return JSON.parse(data);
    }

    return null;

}