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
            productCard.dataset.favorite = "false"; // Inicializa como não favoritado
            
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
        
        // Inicializa os botões de favorito e descrição
        setupFavoriteButtons();
        setupDescriptionButtons();
        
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

    function setupFavoriteButtons() {
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const icon = this.querySelector('i');
                const productCard = this.closest('.product-card');
                
                if (icon.classList.contains('far')) {
                    // Tornar favorito
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    productCard.dataset.favorite = "true";
                } else {
                    // Remover favorito
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    productCard.dataset.favorite = "false";
                }
            });
        });
    }

    function setupDescriptionButtons() {
        document.querySelectorAll('.read-more-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                let expandedText = productCard.querySelector('.description-expanded');
                
                if (!expandedText) {
                    expandedText = document.createElement('div');
                    expandedText.className = 'description-expanded';
                    
                    // Determinar a empresa baseada no produto
                    let empresa = '';
                    const productName = productCard.querySelector('.product-name').textContent;
                    
                    if (productName.includes('HP')) empresa = 'Amazon';
                    else if (productName.includes('Lenovo')) empresa = 'Amazon';
                    else if (productName.includes('Acer')) empresa = 'Amazon';
                    else if (productName.includes('Nike')) empresa = 'Nike';
                    else if (productName.includes('Adidas')) empresa = 'Magazine Luiza';
                    else if (productName.includes('Mizuno')) empresa = 'Netshoes';
                    else if (productName.includes('Hering')) empresa = 'Netshoes';
                    else if (productName.includes('Free Fire')) empresa = 'Amazon';
                    else empresa = 'Magazine Luiza';
                    
                    expandedText.innerHTML = `
                        <div class="company-info">
                            <span>Produto por ${empresa}</span>
                            <i class="fas fa-check-circle verified-icon"></i>
                        </div>
                    `;
                    
                    productCard.insertBefore(expandedText, productCard.querySelector('.product-price'));
                }
                
                expandedText.style.display = expandedText.style.display === 'flex' ? 'none' : 'flex';
                this.classList.toggle('expanded');
            });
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
