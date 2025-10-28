document.addEventListener('DOMContentLoaded', () => {
    const trackOrderForm = document.getElementById('track-order-form');
    const trackingIdInput = document.getElementById('tracking-id-input');
    const orderDetailsContainer = document.getElementById('order-details-container');

    trackOrderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchId = trackingIdInput.value.trim();

        if (!searchId) {
            alert('Please enter an Order ID or Tracking ID.');
            return;
        }

        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];

        // Find the order by either orderId or trackingId
        const foundOrder = allOrders.find(order => order.orderId === searchId || order.trackingId === searchId);

        renderOrderDetails(foundOrder);
    });

    const renderOrderDetails = (order) => {
        orderDetailsContainer.innerHTML = ''; // Clear previous results

        if (!order) {
            orderDetailsContainer.innerHTML = '<p class="error-message">No order found with that ID. Please check the ID and try again.</p>';
            return;
        }

        // Re-use the order-card structure from the profile page for consistency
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
                <h4>Items in this order:</h4>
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

        orderDetailsContainer.appendChild(orderCard);
    };
});