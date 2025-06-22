if (!localStorage.getItem("products")) {

    localStorage.setItem("products", JSON.stringify([

        {
            "label": "HP G9",
            "price": 2799.00,
            "tags": ["notebook", "hp"],
            "description": "Notebook HP com processador Intel Core i5, 8GB RAM e SSD 256GB.",
            "image_url": "https://m.media-amazon.com/images/I/617ASXJWX2L._AC_SL1500_.jpg",
            "url": "https://www.amazon.com.br/Notebook-HP-Intel-Core-Gera%C3%A7%C3%A3o/dp/B0DP3DM5YK/ref=sr_1_3?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=11X9LSQMEGLV7&dib=eyJ2IjoiMSJ9.lLmY4tMI0EGl6tcCLArCgLZwWUZWBJ_Zas-P1f-H2PjPI9bWB8aLaqQyScmPw9_1gQVCtxOle9ZM_8KG03me9zwZvFnXzXqfF99cuptEvUR2oVu_ZwQGtIKYnv6Slk_y5hjbDoT1ryU9U_6Vd6KGe2gfqOpGkXG5CNKdDDMnKXJa-G5OCTDktLDmU4VU-bmvM7_2OseCsBFWFJWQDlPyYSScpzeoDgNYxeThCjVYNt2HLLNNg3IQokWMtjmad_rWx1-zaaZEk1_eLjvxFm0athohn6YEiXoMCkhmJ3h2faI.ucA-pcdkWXInjLBpqIDaO5JI-JOYAY1zM2t9Bf7ojJs&dib_tag=se&keywords=Notebook+HP+G9&qid=1745360074&sprefix=%2Caps%2C752&sr=8-3&ufe=app_do%3Aamzn1.fos.25548f35-0de7-44b3-b28e-0f56f3f96147"
        },
        {
            "label": "Lenovo IdeaPad 1i",
            "price": 3198.00,
            "tags": ["notebook", "lenovo"],
            "description": "Notebook Lenovo com tela Full HD, 12GB RAM e armazenamento de 512GB SSD.",
            "image_url": "https://m.media-amazon.com/images/I/51Ri6f37FRL._AC_SL1000_.jpg",
            "url": "https://www.amazon.com.br/Notebook-Lenovo-Ideapad-i5-1235U-512GB/dp/B0CK3R8JYG/ref=sr_1_3?crid=2Q3SCA6UX0DL7&dib=eyJ2IjoiMSJ9.Rt-ohGM_gwHnEiQmeEpl7CXdCB_fXCZ3nja1C927l973DvdJErDJq-XSjVTB8iGWpALGGrYCvl38D6EGkOrX8HUA3vYjTSJ_pQsD42Amcwd-8tSDotsviPlm48r7MAvv_ouvfsGmR-G2peaV0ek2uT2JhFUmLmYdbkWGsy_BDqC-53ExJWPgLRQWlBivlSBfTnanygOkZAjeTNFPCWAAKp7enTSOwlHk4ZJiuIS60Qxft6wZl94ffqu1PC6GiQ9nfiBMsU2DEKXbwXN4X6SUoE_EUDMFXJUeATkXXk0WHRc._Se0iXFyCT23avbOLGfgBpPnTxJgQVhcKxJXfPS6IFw&dib_tag=se&keywords=lenovo+ideapad+1i&qid=1745360184&sprefix=Lenovo+IdeaPad%2Caps%2C419&sr=8-3&ufe=app_do%3Aamzn1.fos.a492fd4a-f54d-4e8d-8c31-35e0a04ce61e"
        },
        {
            "label": "Acer Aspire 5",
            "price": 3499.00,
            "tags": ["notebook", "acer"],
            "description": "Notebook Acer com placa de vídeo dedicada, 16GB RAM e SSD 1TB.",
            "image_url": "https://m.media-amazon.com/images/I/51ewKqi755L._AC_SL1100_.jpg",
            "url": "https://www.amazon.com.br/Notebook-Aspire-Ryzen-5500U-Windows/dp/B0DHW5TQNS/ref=sr_1_3?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=2EPSZPHSN5UXU&dib=eyJ2IjoiMSJ9.Sh27roEA5xO_QEVBMB12IL-UYW9hiHWowBC-lMf0iIFQhIj8lU1vQjgvNd8HICW5wQvmKD4_XCNfdAPibMmoBs3F_LB5FEWDWmrlUD7YhGbIZiO_WqZtHM7FaNihuHStv4Jtd1Mgob7TIizC5y_38IeJG_4oJvJweQYtjIHECp52sTCBD9eYZwwXnTJV0M34BePyMzx2dFMcTY96BrzB_ntiyMN076sTkXiMfaxMF4KcDlxOUgi_GDhQsFOc8JKkROqAYFg-SiMpAAsuiA-nyPOuJ90P1r9yBAXjWTKpZ8U.vHo8C7-cSPph6pfV2vnutXKIjFNcOB6HPHIA2-xEcnc&dib_tag=se&keywords=Acer+Aspire+5&qid=1745360328&sprefix=acer+aspire+5%2Caps%2C388&sr=8-3&ufe=app_do%3Aamzn1.fos.25548f35-0de7-44b3-b28e-0f56f3f96147"
        },
        {
            "label": "Mochila de Viagem",
            "price": 142.90,
            "tags": ["mochila", "viagem"],
            "description": "Mochila resistente com múltiplos compartimentos e alças acolchoadas.",
            "image_url": "https://a-static.mlcdn.com.br/800x560/mochila-bolsa-masculina-feminina-notebook-bolso-antifurto-cadeado-na-lateral-alto-padrao-e-com-saida-usb-trabalho-faculdade-escolar-viagem-dia-a-dia-aco/criscompany/2104cadeadopreto/aa0ff3527a75844b059172d4ccac74e8.jpeg",
            "url": "https://www.magazineluiza.com.br/mochila-bolsa-masculina-feminina-notebook-bolso-antifurto-cadeado-na-lateral-alto-padrao-e-com-saida-usb-trabalho-faculdade-escolar-viagem-dia-a-dia-aco/p/ja572168b4/pa/pmch/"
        },
        {
            "label": "Mochila Nike",
            "price": 208.99,
            "tags": ["mochila", "nike"],
            "description": "Mochila esportiva com bolso para laptop até 15 polegadas e design ergonômico.",
            "image_url": "https://static.netshoes.com.br/produtos/mochila-nike-elemental/26/2IC-3596-026/2IC-3596-026_zoom1.jpg?ts=1625684414&ims=1088x",
            "url": "https://www.netshoes.com.br/p/mochila-nike-elemental-preto+branco-2IC-3596-026?campaign=gglepqpla,afil_rakuten&selected=2IC-3596-026-01&af_sub1=43984&pid=rakuten_int&af_channel=Affiliates&af_media_type=web&af_adset_id=43984&af_sub_siteID=PqGoi0DnEyQ-Dy9LF30lp5BeUGzNhRzKMw&af_click_lookback=7d&clickid=PqGoi0DnEyQ-Dy9LF30lp5BeUGzNhRzKMw&is_retargeting=true&utm_source=me-s_pgit__&utm_medium=post&utm_campaign=me-s_pgit-_-tnfild__tca___-_-post-_-_var_me_pgit_%3A%3AN3T%3AAF-PG-00-00-00-TD-00-MAS-00%3AN3T%3A%3A_siteplug_&utm_term=PqGoi0DnEyQ-Dy9LF30lp5BeUGzNhRzKMw&utm_content=PqGoi0DnEyQ-Dy9LF30lp5BeUGzNhRzKMw&ranMID=43984&ranU1=b7e8a7799c5e366642266c7ac74c34b1%40bing.com%2Fshop&ranEAID=PqGoi0DnEyQ-Dy9LF30lp5BeUGzNhRzKMw&ranSiteID=PqGoi0DnEyQ-Dy9LF30lp5BeUGzNhRzKMw"
        },
        {
            "label": "Mochila Adidas",
            "price": 123.49,
            "tags": ["mochila", "adidas"],
            "description": "Mochila compacta com compartimento principal espaçoso e bolso lateral para garrafa.",
            "image_url": "https://a-static.mlcdn.com.br/1500x1500/mochila-adidas-linear-backpack-18-5l/netshoes/fba-3795-026-01/2bbaa1c19c51ee1d643860187a8bc9f2.jpeg",
            "url": "https://www.magazineluiza.com.br/mochila-adidas-linear-backpack-18-5l/p/def3k195g9/md/mhcl/"
        },
        {
            "label": "Camiseta Mizuno",
            "price": 49.99,
            "tags": ["camisa", "camiseta", "mizuno"],
            "description": "Camiseta dry-fit para atividades esportivas, disponível em vários tamanhos.",
            "image_url": "https://static.netshoes.com.br/produtos/camiseta-mizuno-energy-masculina/06/2FU-7757-006/2FU-7757-006_zoom1.jpg?ts=1695612829&ims=1088x",
            "url": "https://www.netshoes.com.br/p/camiseta-mizuno-energy-masculina-2FU-7757-006?originList=camisa%20mizuno"
        },
        {
            "label": "Calça Jeans Hering",
            "price": 199.99,
            "tags": ["calça", "hering", "jeans"],
            "description": "Calça jeans masculina com corte moderno e tecido de alta durabilidade.",
            "image_url": "https://static.netshoes.com.br/produtos/calca-jeans-hering-slim-masculina/42/9NC-4407-342/9NC-4407-342_zoom2.jpg?ts=1728926908&ims=1088x",
            "url": "https://www.netshoes.com.br/p/calca-jeans-hering-slim-masculina-9NC-4407-342?originList=cal%C3%A7a%20jeans%20hering"
        },
        {
            "label": "Kit Moletom e Calça Free Fire",
            "price": 149.90,
            "tags": ["moletom", "calça", "freefire"],
            "description": "Conjunto completo de moletom e calça com estampa exclusiva Free Fire.",
            "image_url": "https://m.media-amazon.com/images/I/5186H0UeD+L._AC_SX569_.jpg",
            "url": "https://www.amazon.com.br/Moletom-Canguru-Unissex-Freefire-Cal%C3%A7a/dp/B08WJKTSFH/ref=sr_1_1?adgrpid=1147890797869978&dib=eyJ2IjoiMSJ9.uWU4UWRQmljLirMhSmyx3ywM3wSbsPmErk5NjfilZcIcGtFZYgHZRnbzzoRwKeWlGwZQMgekXBk9gmIZACFAO0gEEzpPeC_ssR2hwLC-1LbF9bVztgKi4Bxb8hOw7nDfuayl2coTGVLcFPKH8xEJMzREEaqVAsM0-7PBUFwMzsOqvyBsFgwNtxHsKAZSGT8_sv4kwI86b60zoQVxAU2Y1-eNmrdvVACNza4x09YSDCe-ChZK4gt0SvP2Azqi3ipVUvo0q0ioaq_uaY7lpzdfLGaC8V306B8gvJzU8b_5sdw.IBlkKVNBaUY1qIm2DKbO3qNNAJaj1ZxJjDaG9tn59U0&dib_tag=se&hvadid=71743340877711&hvbmt=be&hvdev=c&hvlocphy=147632&hvnetw=o&hvqmt=e&hvtargid=kwd-71743690262456%3Aloc-20&hydadcr=5627_13210340&keywords=moletom+free+fire&mcid=552ba79a38d2337e9ae7409237187b7f&qid=1745360688&sr=8-1&ufe=app_do%3Aamzn1.fos.6d798eae-cadf-45de-946a-f477d47705b9"
        }
    ]));

};

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const priceSortSelect = document.getElementById('price-sort');
    const filterFavoritesBtn = document.getElementById('filter-favorites');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const categorySections = document.querySelectorAll('.category-section');
    const container = document.querySelector('.container');
    
    // Carregar produtos do localStorage
    const products = JSON.parse(localStorage.getItem("products")) || [];
    
    // Guardar a estrutura original dos produtos
    const originalProductPositions = new Map();
    categorySections.forEach(section => {
        const sectionId = section.querySelector('.category-title').textContent;
        const products = Array.from(section.querySelectorAll('.product-card'));
        originalProductPositions.set(sectionId, products);
    });
    
    // Estado dos filtros
    let filters = {
        sortBy: '',
        showFavorites: false
    };
    
    // Inicializar botões de favorito e descrição
    setupFavoriteButtons();
    setupDescriptionButtons();
    setupProductLinks();

    // Controle do menu de filtros
    const filterToggle = document.querySelector('.filter-toggle');
    const filtersOverlay = document.querySelector('.filters-overlay');
    const closeFilters = document.querySelector('.close-filters');

    filterToggle.addEventListener('click', function() {
        filtersOverlay.classList.add('active');
    });

    closeFilters.addEventListener('click', function() {
        filtersOverlay.classList.remove('active');
    });

    filtersOverlay.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
    
    // Função para configurar os links dos produtos
    function setupProductLinks() {
        document.querySelectorAll('.product-card').forEach((card, index) => {
            const product = products[index];
            if (product) {
                const verProdutoBtn = card.querySelector('.add-to-cart');
                verProdutoBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    window.open(product.url, '_blank');
                });
            }
        });
    }
    
    // Função para resetar completamente os filtros
    function resetAllFilters() {
        // Resetar estado
        filters.sortBy = '';
        filters.showFavorites = false;
        
        // Resetar UI
        priceSortSelect.value = '';
        filterFavoritesBtn.classList.remove('active');
        
        // Remover seção temporária se existir
        const tempSection = document.querySelector('.temp-filter-section');
        if (tempSection) {
            tempSection.remove();
        }
        
        // Restaurar produtos para suas posições originais
        originalProductPositions.forEach((products, sectionId) => {
            const section = Array.from(categorySections).find(s => 
                s.querySelector('.category-title').textContent === sectionId
            );
            
            if (section) {
                const productsGrid = section.querySelector('.products-grid');
                productsGrid.innerHTML = '';
                
                // Adicionar cada produto de volta na sua seção original
                products.forEach(product => {
                    product.style.display = 'block';
                    productsGrid.appendChild(product);
                });
            }
        });
        
        // Mostrar todas as seções
        categorySections.forEach(section => {
            section.style.display = 'block';
        });
    }
    
    // Event listeners para filtros
    priceSortSelect.addEventListener('change', function() {
        filters.sortBy = this.value === 'Selecionar' ? '' : this.value;
        applyFilters();
    });
    
    filterFavoritesBtn.addEventListener('click', function() {
        filters.showFavorites = !filters.showFavorites;
        this.classList.toggle('active', filters.showFavorites);
        applyFilters();
    });
    
    resetFiltersBtn.addEventListener('click', resetAllFilters);
    
    // Função principal para aplicar filtros
    function applyFilters() {
        // Se não há filtros ativos, resetar
        if (!filters.sortBy && !filters.showFavorites) {
            resetAllFilters();
            return;
        }

        let allProducts = Array.from(document.querySelectorAll('.product-card'));
        
        // Filtrar favoritos se necessário
        if (filters.showFavorites) {
            allProducts = allProducts.filter(card => card.dataset.favorite === 'true');
        }
        
        // Ordenar por preço se necessário
        if (filters.sortBy) {
            allProducts.sort((a, b) => {
                const priceA = parsePrice(a.querySelector('.product-price').textContent);
                const priceB = parsePrice(b.querySelector('.product-price').textContent);
                return filters.sortBy === 'low-to-high' ? priceA - priceB : priceB - priceA;
            });
        }
        
        // Criar/atualizar seção temporária
        let tempSection = document.querySelector('.temp-filter-section');
        if (!tempSection) {
            tempSection = document.createElement('section');
            tempSection.className = 'category-section temp-filter-section';
            const title = filters.showFavorites ? 'Favoritos' : 'Resultados da Busca';
            tempSection.innerHTML = `<h2 class="category-title">${title}</h2><div class="products-grid"></div>`;
            container.insertBefore(tempSection, container.firstChild);
        }
        
        const tempGrid = tempSection.querySelector('.products-grid');
        tempGrid.innerHTML = '';
        
        // Mover produtos filtrados para a seção temporária
        allProducts.forEach(product => {
            tempGrid.appendChild(product);
            product.style.display = 'block';
        });
        
        // Esconder seções originais
        categorySections.forEach(section => {
            section.style.display = 'none';
        });
    }
    
    // Função auxiliar para converter preço para número
    function parsePrice(priceString) {
        return parseFloat(priceString.replace('R$', '').replace(/\./g, '').replace(',', '.'));
    }

    // Configurar botões de favorito
    function setupFavoriteButtons() {
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            // Verificar se já está favoritado
            const productCard = btn.closest('.product-card');
            const isFavorite = productCard.dataset.favorite === 'true';
            
            // Atualizar ícone inicial
            const icon = btn.querySelector('i');
            if (isFavorite) {
                icon.classList.remove('far');
                icon.classList.add('fas');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
            }

            // Adicionar evento de clique
            btn.addEventListener('click', function() {
                const icon = this.querySelector('i');
                const productCard = this.closest('.product-card');
                
                if (icon.classList.contains('far')) {
                    // Tornar favorito
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    productCard.dataset.favorite = 'true';
                } else {
                    // Remover favorito
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    productCard.dataset.favorite = 'false';
                }
                
                // Se o filtro de favoritos estiver ativo, atualizar a exibição
                if (filters.showFavorites) {
                    applyFilters();
                }
            });
        });
    }

    // Configurar botões de descrição expandida
    function setupDescriptionButtons() {
        document.querySelectorAll('.read-more-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                let expandedText = productCard.querySelector('.description-expanded');
                
                // Se não existir, cria o elemento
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
                
                // Alternar visibilidade
                expandedText.style.display = expandedText.style.display === 'flex' ? 'none' : 'flex';
                this.classList.toggle('expanded');
            });
        });
    }
});

  document.addEventListener('DOMContentLoaded', function () {
    const produtos = JSON.parse(localStorage.getItem('produtos')) || [];
    const sectionNovosProdutos = document.getElementById('novosProdutosSection');
    const produtosDinamicos = document.getElementById('produtosDinamicos');

    if (produtos.length === 0) {
      sectionNovosProdutos.style.display = 'none';
      return;
    }

    // Exibir a seção
    sectionNovosProdutos.style.display = 'block';

    produtos.slice().reverse().forEach(produto => {
      const div = document.createElement('div');
      div.className = 'product-card';

      div.innerHTML = `
        <div class="product-header">
          <div class="product-image-container">
            <img src="${produto.imagem}" alt="${produto.nome}" class="product-image">
          </div>
          <button class="favorite-btn"><i class="far fa-heart"></i></button>
        </div>
        <h3 class="product-name">${produto.nome}</h3>
        <div class="product-description">
          <p class="description-text">${produto.descricao}</p>
          <button class="read-more-btn"><i class="fas fa-chevron-down"></i></button>
        </div>
        <p class="product-price">R$ ${produto.preco.toFixed(2)}</p>
        <button class="add-to-cart">Ver Produto</button>
      `;

      produtosDinamicos.appendChild(div);
    });
  });