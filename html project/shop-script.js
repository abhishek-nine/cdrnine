document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const addToWishlistButtons = document.querySelectorAll('.add-to-wishlist-btn');
    const logoutButton = document.getElementById('logout-btn');
    const searchForm = document.getElementById('search-form'); // Search form might not exist on all pages

    // Initialize cart and wishlist
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    // Define updateCartCount globally so other scripts can call it
    // (e.g., checkout-script.js after an order is placed)
    window.updateCartCount = () => {
        const cartCountElement = document.getElementById('cart-count');
        const currentCart = JSON.parse(sessionStorage.getItem('cart')) || [];
        cartCountElement.textContent = cart.length;
        if (cartCountElement) {
            cartCountElement.textContent = currentCart.length;
        }
    };

    const updateProductCardButtons = () => {
        const productCards = document.querySelectorAll('.product-card');
        const currentCart = JSON.parse(sessionStorage.getItem('cart')) || [];

        productCards.forEach(card => {
            const productName = card.dataset.name;
            const button = card.querySelector('.add-to-cart-btn');
            const isInCart = currentCart.some(item => item.name === productName);

            if (isInCart && button) {
                button.textContent = 'View Cart';
                button.classList.add('view-cart-btn');
                button.onclick = () => window.location.href = 'cart.html';
            }
        });
    };

    // --- Event Delegation for Add to Cart ---
    document.body.addEventListener('click', (e) => {
        if (e.target.matches('.add-to-cart-btn') && !e.target.matches('.view-cart-btn')) {
            const button = e.target;
            const productCard = button.closest('.product-card');
            const product = {
                name: productCard.dataset.name,
                price: parseFloat(productCard.dataset.price),
                image: productCard.dataset.image,
                quantity: 1 // Default quantity
            };

            let currentCart = JSON.parse(sessionStorage.getItem('cart')) || [];
            currentCart.push(product);
            sessionStorage.setItem('cart', JSON.stringify(currentCart));
            window.updateCartCount();
            updateProductCardButtons(); // Re-check and update the button state
        }
    });

    // --- Add to Wishlist Logic ---
    addToWishlistButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productCard = button.closest('.product-card');
            const product = {
                name: productCard.dataset.name,
                price: parseFloat(productCard.dataset.price),
                image: productCard.dataset.image,
            };

            // Check if item is already in wishlist
            if (wishlist.some(item => item.name === product.name)) {
                alert('This item is already in your wishlist.');
                return;
            }

            wishlist.push(product);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));

            alert('Item added to wishlist!');
        });
    });

    // --- Logout Logic ---
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            // Remove the loggedIn flag from localStorage but keep user credentials
            localStorage.removeItem('loggedIn');
            
            // Redirect to the login page
            window.location.href = 'login.html';
        });
    }

    // --- Search Logic ---
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            const searchInput = document.getElementById('search-input');
            const query = searchInput.value.trim();

            // If the form is not active and there's no query, prevent submission,
            // activate the form, and focus the input.
            if (!searchForm.classList.contains('active') && !query) {
                e.preventDefault();
                searchForm.classList.add('active');
                searchInput.focus();
                return;
            }

            // If there is a query, let the form submit and navigate.
            if (query) {
                e.preventDefault(); // Prevent default only if we are handling navigation
                window.location.href = `search.html?q=${encodeURIComponent(query)}`;
            } else {
                // If the form is active but the query is empty, prevent submission.
                e.preventDefault();
            }
        });
    }

    // --- Subscribe Logic ---
    // Using event delegation on the body to handle the subscribe button in the footer
    document.body.addEventListener('click', (e) => {
        // Find the subscribe button by checking its text content and parent
        if (e.target.tagName === 'BUTTON' && e.target.textContent === 'Subscribe' && e.target.closest('.footer-column')) {
            e.preventDefault(); // Prevent any default form submission
            const footerColumn = e.target.closest('.footer-column');
            const emailInput = footerColumn.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (email) {
                let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
                if (subscribers.includes(email)) {
                    alert('This email is already subscribed.');
                } else {
                    subscribers.push(email);
                    localStorage.setItem('subscribers', JSON.stringify(subscribers));
                    alert('Thank you for subscribing!');
                    emailInput.value = ''; // Clear the input field
                }
            } else {
                alert('Please enter a valid email address.');
            }
        }
    });

    // Initial cart count on page load
    // Call the global updateCartCount function
    window.updateCartCount();
    updateProductCardButtons();
});