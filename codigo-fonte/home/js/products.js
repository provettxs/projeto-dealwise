// variáveis importantes
const mainTags = ["notebook", "smartphone", "camisa"];
const selectedTags = [];

// variável referente à seção dos produtos
const productsContainer = document.querySelector(".products");

// função responsável por selecionar tags aleatórias para serem exibidas inicialmente
for (let i = 0; i < mainTags.length;) {

    let randomTag = mainTags[Math.floor(Math.random() * mainTags.length)];

    if (!selectedTags.includes(randomTag)) {
        selectedTags.push(randomTag);
        i++;
    }

}

// função responsável por adicionar os produtos das tags selecionadas ao conteúdo da página
document.addEventListener("DOMContentLoaded", () => {

    fetch("./json/products.json")
        .then(response => response.json())
        .then(products => {

            for (let i = 0; i < selectedTags.length; i++) {

                let currentTag = selectedTags[i];

                let filteredProducts = products.filter(product =>
                    product.tags.includes(currentTag)
                );

                let section = document.createElement("div");
                section.classList.add("section");

                let sectionTitle = document.createElement("h2");
                sectionTitle.textContent = currentTag.charAt(0).toUpperCase() + currentTag.slice(1).toLowerCase() + "s";
                section.appendChild(sectionTitle);                

                let boxContainer = document.createElement("div");
                boxContainer.classList.add("box-container");

                filteredProducts.forEach(product => {

                    let box = document.createElement("div");
                    box.classList.add("product-box");

                    let img = document.createElement("img");
                    img.src = product.image_url;
                    img.draggable = false;
                    box.appendChild(img);

                    let label = document.createElement("h3");
                    label.textContent = product.label;
                    box.appendChild(label);

                    let link = document.createElement("a");
                    link.href = product.url;
                    link.target = "_blank"
                    link.textContent = `R$ ${product.price.toFixed(2).replace(".", ",")}`;
                    box.appendChild(link);

                    boxContainer.appendChild(box);

                });

                section.appendChild(boxContainer);
                document.querySelector("main .products").appendChild(section);

            }

        });

    document.querySelector('.search-bar').addEventListener('input', function() {
    if (this.value.length > 2) { // Se digitar mais de 2 caracteres
        fetch('../resultados/html/index.html')
            .then(response => response.text())
            .then(html => {
                document.getElementById('results-container').innerHTML = html;
            })
            .catch(err => console.error("Erro ao carregar resultados:", err));
    }

});
