document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const priceSortSelect = document.getElementById('price-sort');
    const filterFavoritesBtn = document.getElementById('filter-favorites');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const categorySections = document.querySelectorAll('.category-section');
    const container = document.querySelector('.container');
    
    // Guardar a estrutura original dos produtos
    const originalProductPositions = new Map();
    categorySections.forEach(section => {
        const sectionId = section.querySelector('.category-title').textContent;
        const products = Array.from(section.querySelectorAll('.product-card'));
        originalProductPositions.set(sectionId, products);
    });
    
    // Inicializar botões de favorito
setupFavoriteButtons();

// Garantir que os favoritos existentes sejam renderizados corretamente
document.querySelectorAll('.product-card').forEach(card => {
    if (card.dataset.favorite === 'true') {
        const btn = card.querySelector('.favorite-btn');
        const icon = btn.querySelector('i');
        icon.classList.remove('far');
        icon.classList.add('fas');
    }
});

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
    
    // Estado dos filtros
    let filters = {
        sortBy: '',
        showFavorites: false
    };
    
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
                productsGrid.innerHTML = ''; // Limpar o grid
                
                // Adicionar cada produto de volta na sua seção original
                products.forEach(product => {
                    product.style.display = 'block'; // Garantir que está visível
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

    // Adicionar/remover favoritos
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
});
