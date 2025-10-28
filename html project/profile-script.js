document.addEventListener('DOMContentLoaded', () => {
    // Get elements for displaying details
    const profileEmailElem = document.getElementById('profile-email');
    const profileNameElem = document.getElementById('profile-name');
    const profileAddressElem = document.getElementById('profile-address');
    const profilePhoneElem = document.getElementById('profile-phone');

    // Get form elements
    const updateForm = document.getElementById('update-profile-form');
    const updateNameInput = document.getElementById('update-name');
    const updateAddressInput = document.getElementById('update-address');
    const updatePhoneInput = document.getElementById('update-phone');
    const orderHistoryContainer = document.getElementById('order-history-container');

    // Function to load and display user details
    const loadUserDetails = () => {
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const currentUser = users.find(u => u.email === currentUserEmail);

        if (!currentUser) return;
        const userProfile = currentUser.profile || {};

        // Display details
        profileEmailElem.textContent = currentUser.email || 'Not available';
        profileNameElem.textContent = userProfile.name || 'Not set';
        profileAddressElem.textContent = userProfile.address || 'Not set';
        profilePhoneElem.textContent = userProfile.phone || 'Not set';

        // Pre-fill form
        updateNameInput.value = userProfile.name || "";
        updateAddressInput.value = userProfile.address || "";
        updatePhoneInput.value = userProfile.phone || "";
    };

    // Handle form submission
    updateForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const userProfile = {
            name: updateNameInput.value.trim(),
            address: updateAddressInput.value.trim(),
            phone: updatePhoneInput.value.trim(),
        };

        // Find the current user and update their profile
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.email === currentUserEmail);

        if (userIndex !== -1) {
            users[userIndex].profile = userProfile;
            localStorage.setItem('users', JSON.stringify(users));
        }

        alert('Profile updated successfully!');
        loadUserDetails(); // Reload details to show the update
    });

    // Function to load and display user's order history
    const loadOrderHistory = () => {
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];

        const userOrders = allOrders.filter(order => order.customerEmail === currentUserEmail).reverse(); // Show newest first

        if (userOrders.length === 0) {
            orderHistoryContainer.innerHTML = '<p>You have not placed any orders yet.</p>';
            return;
        }

        orderHistoryContainer.innerHTML = ''; // Clear previous content

        userOrders.forEach(order => {
            const itemsListHTML = order.items.map(item => `
                <div class="order-item-summary">
                    <img src="${item.image}" alt="${item.name}">
                    <span>${item.name} (x${item.quantity})</span>
                </div>
            `).join('');

            const orderCard = document.createElement('div');
            orderCard.className = 'order-card';
            orderCard.innerHTML = `
                <div class="order-card-header">
                    <div>
                        <strong>Order ID:</strong> ${order.orderId}
                    </div>
                    <div>
                        <strong>Date:</strong> ${new Date(order.timestamp).toLocaleDateString()}
                    </div>
                </div>
                <div class="order-card-body">
                    ${itemsListHTML}
                </div>
                <div class="order-card-footer">
                    <div class="order-total">
                        <strong>Total: $${order.totalAmount.toFixed(2)}</strong>
                    </div>
                    <div class="order-status">
                        <strong>Status:</strong> <span class="status-${order.status.toLowerCase()}">${order.status}</span>
                    </div>
                    <div class="order-tracking">
                        <strong>Tracking ID:</strong> ${order.trackingId}
                    </div>
                </div>
            `;
            orderHistoryContainer.appendChild(orderCard);
        });
    };

    // Initial load of user details
    loadUserDetails();
    // Initial load of order history
    loadOrderHistory();
});