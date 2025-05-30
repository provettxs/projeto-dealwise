document.addEventListener("DOMContentLoaded", function () {
    const mainTags = ["notebook", "smartphone", "camisa"];
    const productsContainer = document.querySelector("main .products");
    const products = JSON.parse(localStorage.getItem("products")) || [];

    function showProductsByTag(tag) {
        productsContainer.innerHTML = "";
        const filteredProducts = products.filter(product =>
            product.tags.includes(tag.toLowerCase())
        );

        if (filteredProducts.length === 0) {
            productsContainer.textContent = `Nenhum produto encontrado para "${tag}"`;
            return;
        }

        let section = document.createElement("div");
        section.classList.add("section");

        let sectionTitle = document.createElement("h2");
        sectionTitle.textContent = tag.charAt(0).toUpperCase() + tag.slice(1) + "s";
        section.appendChild(sectionTitle);

        let boxContainer = document.createElement("div");
        boxContainer.classList.add("box-container");
        section.appendChild(boxContainer);

        filteredProducts.forEach(product => {
            let productBox = document.createElement("div");
            productBox.classList.add("product-box");
            productBox.innerHTML = `
                <img src="${product.image_url}" draggable="false" alt="${product.label}">
                <h3>${product.label}</h3>
                <div class="actions">
                    <a href="${product.url}" target="_blank">R$ ${product.price.toFixed(2).replace(".", ",")}</a>
                    <p><i class="fi fi-sr-star"></i></p>
                </div>
            `;
            boxContainer.appendChild(productBox);
        });

        productsContainer.appendChild(section);
    }

    function searchProducts(query) {
        query = query.toLowerCase().trim();

        if (!query) return products;

        return products.filter(product => {
            const labelMatch = product.label.toLowerCase().includes(query);
            const tagsMatch = product.tags.some(tag => tag.toLowerCase().includes(query));
            return labelMatch || tagsMatch;
        });
    }

    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const query = searchInput.value.trim();
            if (!query) {
                productsContainer.innerHTML = "";
                mainTags.forEach(tag => showProductsByTag(tag));
                return;
            }

            const results = searchProducts(query);
            productsContainer.innerHTML = "";

            if (results.length === 0) {
                productsContainer.textContent = `Nenhum produto encontrado para "${query}"`;
                return;
            }



            let section = document.createElement("div");
            section.classList.add("section");

            let sectionTitle = document.createElement("h2");
            sectionTitle.textContent = `Resultados para "${query}"`;
            section.appendChild(sectionTitle);

            let boxContainer = document.createElement("div");
            boxContainer.classList.add("box-container");
            section.appendChild(boxContainer);

            results.forEach(product => {
                let productBox = document.createElement("div");
                productBox.classList.add("product-box");
                productBox.innerHTML = `
                    <img src="${product.image_url}" draggable="false" alt="${product.label}">
                    <h3>${product.label}</h3>
                    <div class="actions">
                        <a href="${product.url}" target="_blank">R$ ${product.price.toFixed(2).replace(".", ",")}</a>
                        <p><i class="fi fi-sr-star"></i></p>
                    </div>
                `;
                boxContainer.appendChild(productBox);
            });

            productsContainer.appendChild(section);
        }
    });
});
