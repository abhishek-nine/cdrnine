document.addEventListener('DOMContentLoaded', () => {
    const shippingForm = document.getElementById('shipping-form');
    const paymentSection = document.querySelector('.payment-section');
    const placeOrderBtn = document.getElementById('place-order-btn');
    const checkoutItemsContainer = document.getElementById('checkout-items-container');
    const checkoutSubtotalElem = document.getElementById('checkout-subtotal');
    const checkoutTotalElem = document.getElementById('checkout-total');

    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    let shippingDetails = JSON.parse(localStorage.getItem('shippingDetails')) || {};

    // Redirect if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before checking out.');
        window.location.href = 'shop.html';
        return;
    }

    // --- Functions to manage data and UI ---

    const calculateTotals = () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        // No discount logic implemented for checkout yet, so total = subtotal
        const total = subtotal;

        checkoutSubtotalElem.textContent = `$${subtotal.toFixed(2)}`;
        checkoutTotalElem.textContent = `$${total.toFixed(2)}`;
        return { subtotal, total };
    };

    const renderOrderSummary = () => {
        checkoutItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'checkout-item';
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p>Price: $${item.price.toFixed(2)}</p>
                    <p>Quantity: ${item.quantity}</p>
                </div>
                <span class="item-total">$${(item.price * item.quantity).toFixed(2)}</span>
            `;
            checkoutItemsContainer.appendChild(itemDiv);
        });
        calculateTotals();
    };

    const loadShippingDetails = () => {
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const currentUser = users.find(u => u.email === currentUserEmail);

        if (currentUser && currentUser.profile) {
            const profile = currentUser.profile;
            document.getElementById('full-name').value = profile.name || '';
            document.getElementById('phone-number').value = profile.phone || '';
            // If address details are stored in profile, pre-fill them
            if (profile.address) {
                // This is a simple split, a more robust solution would store address parts separately
                const addressParts = profile.address.split(',').map(part => part.trim());
                document.getElementById('address-line1').value = addressParts[0] || '';
                document.getElementById('address-line2').value = addressParts[1] || '';
                document.getElementById('city').value = addressParts[2] || '';
                document.getElementById('state').value = addressParts[3] || '';
                document.getElementById('pincode').value = addressParts[4] || '';
            }
        }

        // Also check if details were saved from a previous checkout session
        if (shippingDetails.fullName) {
            document.getElementById('full-name').value = shippingDetails.fullName;
            document.getElementById('address-line1').value = shippingDetails.addressLine1;
            document.getElementById('address-line2').value = shippingDetails.addressLine2;
            document.getElementById('city').value = shippingDetails.city;
            document.getElementById('state').value = shippingDetails.state;
            document.getElementById('pincode').value = shippingDetails.pincode;
            document.getElementById('phone-number').value = shippingDetails.phoneNumber;
        }
    };

    // --- Event Listeners ---

    shippingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        if (!shippingForm.checkValidity()) {
            alert('Please fill in all required shipping details correctly.');
            return;
        }

        shippingDetails = {
            fullName: document.getElementById('full-name').value.trim(),
            addressLine1: document.getElementById('address-line1').value.trim(),
            addressLine2: document.getElementById('address-line2').value.trim(),
            city: document.getElementById('city').value.trim(),
            state: document.getElementById('state').value.trim(),
            pincode: document.getElementById('pincode').value.trim(),
            phoneNumber: document.getElementById('phone-number').value.trim(),
        };

        localStorage.setItem('shippingDetails', JSON.stringify(shippingDetails));

        // Hide shipping form, show payment options
        shippingForm.querySelector('button[type="submit"]').classList.add('hidden');
        paymentSection.classList.remove('hidden');
    });

    placeOrderBtn.addEventListener('click', () => {
        const selectedPaymentMethod = document.querySelector('input[name="payment-method"]:checked');

        if (!selectedPaymentMethod) {
            alert('Please select a payment method.');
            return;
        }

        // Simulate payment based on method
        let paymentMessage = '';
        switch (selectedPaymentMethod.value) {
            case 'cod':
                paymentMessage = 'Order placed successfully! Payment will be collected on delivery.';
                break;
            case 'card':
                paymentMessage = 'Simulating card payment... Payment successful!';
                break;
            case 'upi':
                paymentMessage = 'Simulating UPI payment... Payment successful!';
                break;
        }

        const orderDetails = {
            orderId: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`, // Simple unique ID
            trackingId: `ABM${Date.now()}`, // Simulated Tracking ID
            timestamp: new Date().toISOString(),
            customerEmail: localStorage.getItem('currentUserEmail'),
            items: cart,
            shipping: shippingDetails,
            paymentMethod: selectedPaymentMethod.value,
            totalAmount: calculateTotals().total,
            status: 'Pending', // Initial status
        };
        // --- Save Order Details for Admin Portal ---
        let allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        allOrders.push(orderDetails);
        localStorage.setItem('allOrders', JSON.stringify(allOrders));
        // --- End Save Order Details ---

        // Show confirmation message
        alert(paymentMessage);

        // Redirect to order confirmation page
        window.location.href = `order-confirmation.html?trackingId=${orderDetails.trackingId}`;

        // Clear cart after successful order
        sessionStorage.removeItem('cart');
    });

    // --- Initializations ---
    renderOrderSummary();
    loadShippingDetails();
});