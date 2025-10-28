document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.querySelector('.cart-items-container');
    const subtotalAmountElem = document.getElementById('subtotal-amount');
    const discountAmountElem = document.getElementById('discount-amount');
    const totalAmountElem = document.getElementById('total-amount');
    const applyCouponBtn = document.getElementById('apply-coupon-btn');
    const proceedToCheckoutBtn = document.getElementById('proceed-to-checkout-btn');
    const couponCodeInput = document.getElementById('coupon-code');

    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    let discount = 0;

    const renderCart = () => {
        cartItemsContainer.innerHTML = ''; // Clear existing items

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty. <a href="shop.html">Go shopping!</a></p>';
            updateSummary();
            return;
        }

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="price">$${item.price.toFixed(2)}</p>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });

        updateSummary();
    };

    const updateSummary = () => {
        const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
        const total = subtotal - discount;

        subtotalAmountElem.textContent = `$${subtotal.toFixed(2)}`;
        discountAmountElem.textContent = `-$${discount.toFixed(2)}`;
        totalAmountElem.textContent = `$${total.toFixed(2)}`;
    };

    const applyCoupon = () => {
        const code = couponCodeInput.value.trim().toUpperCase();

        if (code === 'DIWALI10') {
            const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
            discount = subtotal * 0.10; // 10% discount
            alert('Coupon "DIWALI10" applied successfully!');
        } else {
            discount = 0;
            alert('Invalid coupon code.');
        }
        couponCodeInput.value = '';
        updateSummary();
    };

    applyCouponBtn.addEventListener('click', applyCoupon);

    // Handle Proceed to Checkout button click
    if (proceedToCheckoutBtn) {
        proceedToCheckoutBtn.addEventListener('click', () => {
            window.location.href = 'checkout.html';
        });
    }

    // Initial render on page load
    renderCart();
});