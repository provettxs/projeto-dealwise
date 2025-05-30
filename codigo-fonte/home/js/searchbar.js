document.addEventListener("DOMContentLoaded", function () {
    const productsContainer = document.getElementById("productsContainer");
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const searchInput = document.getElementById("searchInput");
    const mainContainer = document.querySelector(".container");

function displaySearchResults(results, query) {
    // Adiciona classe ao body para indicar que há uma pesquisa ativa
    document.body.classList.add("search-active");
    
    const resultsContainer = document.getElementById("productsContainer");
    resultsContainer.innerHTML = "";

    if (results.length === 0) {
        resultsContainer.innerHTML = `<p class="no-results">Nenhum produto encontrado para "${query}"</p>`;
        return;
    }

    let section = document.createElement("div");
    section.classList.add("search-results");

    let sectionTitle = document.createElement("h2");
    sectionTitle.textContent = `Resultados para "${query}" (${results.length})`;
    section.appendChild(sectionTitle);

    let gridContainer = document.createElement("div");
    gridContainer.classList.add("products-grid");
    section.appendChild(gridContainer);

    results.forEach(product => {
        let productCard = document.createElement("div");
        productCard.classList.add("product-card");
        productCard.innerHTML = `
            <div class="product-header">
                <div class="product-image-container">
                    <img src="${product.image_url}" alt="${product.label}" class="product-image">
                </div>
                <button class="favorite-btn"><i class="far fa-heart"></i></button>
            </div>
            <h3 class="product-name">${product.label}</h3>
            <div class="product-description">
                <p class="description-text">${product.description || product.label}</p>
                <button class="read-more-btn"><i class="fas fa-chevron-down"></i></button>
            </div>
            <p class="product-price">R$ ${product.price.toFixed(2).replace(".", ",")}</p>
            <a href="${product.url}" target="_blank" class="add-to-cart">Ver produto</a>
        `;
        gridContainer.appendChild(productCard);
    });

    resultsContainer.appendChild(section);
    
    // Rolagem suave para os resultados
    setTimeout(() => {
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function searchProducts(query) {
    query = query.toLowerCase().trim();
    
    if (!query) {
        // Remove a classe de pesquisa ativa e esconde os resultados
        document.body.classList.remove("search-active");
        document.getElementById("productsContainer").innerHTML = "";
        return [];
    }

    return products.filter(product => {
        const labelMatch = product.label.toLowerCase().includes(query);
        const tagsMatch = product.tags.some(tag => 
            tag.toLowerCase().includes(query) || 
            query.includes(tag.toLowerCase())
        );
        const priceMatch = product.price.toString().includes(query);
        
        return labelMatch || tagsMatch || priceMatch;
    });
}

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const query = searchInput.value.trim();
            const results = searchProducts(query);
            displaySearchResults(results, query);
        }
    });

    // Limpar pesquisa quando clicar no logo
    document.querySelector(".logo").addEventListener("click", function() {
        searchInput.value = "";
        document.body.classList.remove("search-active");
        productsContainer.innerHTML = "";
    });
});
