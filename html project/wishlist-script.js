document.addEventListener('DOMContentLoaded', () => {
    const wishlistContainer = document.getElementById('wishlist-container');

    // Use localStorage for wishlist to make it persistent
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];

    const saveWishlist = () => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    };

    const saveCart = () => {
        sessionStorage.setItem('cart', JSON.stringify(cart));
        // Call the global cart update function from shop-script.js
        if (window.updateCartCount) {
            window.updateCartCount();
        }
    };

    const renderWishlist = () => {
        wishlistContainer.innerHTML = ''; // Clear existing items

        if (wishlist.length === 0) {
            wishlistContainer.innerHTML = '<p>Your wishlist is empty. <a href="shop.html">Start exploring!</a></p>';
            return;
        }

        wishlist.forEach((item, index) => {
            const wishlistItem = document.createElement('div');
            wishlistItem.className = 'wishlist-item';
            wishlistItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="item-actions">
                    <button class="add-to-cart-btn" data-index="${index}">Add to Cart</button>
                    <button class="remove-from-wishlist-btn" data-index="${index}">Remove</button>
                </div>
            `;
            wishlistContainer.appendChild(wishlistItem);
        });
    };

    // Event delegation for actions
    wishlistContainer.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        if (index === undefined) return;

        // Handle "Remove" button click
        if (e.target.classList.contains('remove-from-wishlist-btn')) {
            // Remove item from wishlist array
            wishlist.splice(index, 1);
            saveWishlist();
            renderWishlist();
            alert('Item removed from wishlist.');
        }

        // Handle "Add to Cart" button click
        if (e.target.classList.contains('add-to-cart-btn')) {
            const itemToMove = wishlist[index];
            
            // Add to cart
            cart.push({ ...itemToMove, quantity: 1 }); // Add with quantity
            saveCart();

            // Remove from wishlist
            wishlist.splice(index, 1);
            saveWishlist();

            renderWishlist();
        }
    });


    // Initial render on page load
    renderWishlist();
});