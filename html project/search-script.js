document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('search-results-grid');
    const queryTermElem = document.getElementById('search-query-term');

    // Get search query from URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');

    queryTermElem.textContent = query;

    const renderResults = (products) => {
        resultsGrid.innerHTML = ''; // Clear previous results

        if (products.length === 0) {
            resultsGrid.innerHTML = '<p>No products found matching your search.</p>';
            return;
        }

        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            // Set data attributes for cart/wishlist functionality
            productCard.dataset.name = product.name;
            productCard.dataset.price = product.price;
            productCard.dataset.image = product.image;

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <div class="actions">
                    <button class="add-to-wishlist-btn">♡</button>
                    <button class="add-to-cart-btn">Add to Cart</button>
                </div>
            `;
            resultsGrid.appendChild(productCard);
        });

        // After rendering, update the state of the buttons on this page
        // This function is defined in shop-script.js
        if (window.updateProductCardButtons) window.updateProductCardButtons();
    };

    const performSearch = (searchQuery) => {
        if (!searchQuery) {
            renderResults([]);
            return;
        }

        const lowerCaseQuery = searchQuery.toLowerCase();

        // The `allProducts` array comes from `products.js`
        const filteredProducts = allProducts.filter(product =>
            product.name.toLowerCase().includes(lowerCaseQuery)
        );

        renderResults(filteredProducts);
    };

    // Perform the initial search on page load
    performSearch(query);
});