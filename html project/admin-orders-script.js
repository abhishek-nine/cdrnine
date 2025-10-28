document.addEventListener('DOMContentLoaded', () => {
    const adminPassword = 'adminabhishek'; // Use the same admin password
    const ordersContainer = document.getElementById('orders-container');

    const checkAdminAccess = () => {
        const enteredPassword = prompt('Please enter the admin password:');

        if (enteredPassword === adminPassword) {
            loadOrderData();
        } else {
            alert('Incorrect password. Access denied.');
            window.location.href = 'index.html'; // Redirect to login page if password is wrong
        }
    };

    const saveOrders = (orders) => {
        localStorage.setItem('allOrders', JSON.stringify(orders));
    };

    const loadOrderData = () => {
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];

        if (allOrders.length === 0) {
            ordersContainer.innerHTML = '<p>No orders have been placed yet.</p>';
            return;
        }

        let ordersHTML = `
            <table class="orders-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Customer Email</th>
                        <th>Items</th>
                        <th>Shipping Address</th>
                        <th>Phone</th>
                        <th>Payment Method</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th> <!-- New column header -->
                    </tr>
                </thead>
                <tbody>
        `;

        allOrders.forEach(order => {
            const shipping = order.shipping;
            const itemsList = order.items.map(item => `
                <li>${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}</li>
            `).join('');

            ordersHTML += `
                <tr>
                    <td>${order.orderId}</td>
                    <td>${new Date(order.timestamp).toLocaleString()}</td>
                    <td>${order.customerEmail}</td>
                    <td>
                        <ul class="order-items-list">
                            ${itemsList}
                        </ul>
                    </td>
                    <td>
                        ${shipping.fullName}<br>
                        ${shipping.addressLine1}<br>
                        ${shipping.addressLine2 ? shipping.addressLine2 + '<br>' : ''}
                        ${shipping.city}, ${shipping.state} - ${shipping.pincode}
                    </td>
                    <td>${shipping.phoneNumber}</td>
                    <td>${order.paymentMethod.toUpperCase()}</td>
                    <td>${order.status}</td>
                    <td>
                        <span class="status-display status-${order.status.toLowerCase()}">${order.status}</span>
                    </td>
                    <td>
                        <select class="order-status-select" data-order-id="${order.orderId}">
                            <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="Approved" ${order.status === 'Approved' ? 'selected' : ''}>Approved</option>
                            <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                            <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                            <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </td>
                </tr>
            `;
        });

        ordersHTML += '</tbody></table>';
        ordersContainer.innerHTML = ordersHTML;

        // Update the total amount after the table is rendered
        // This was missing from the previous version, causing total to be in the status column
        // Re-rendering the table will fix this.
    };

    // Event listener for status changes
    ordersContainer.addEventListener('change', (e) => {
        if (e.target.classList.contains('order-status-select')) {
            const orderId = e.target.dataset.orderId;
            const newStatus = e.target.value;

            let allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
            const orderIndex = allOrders.findIndex(order => order.orderId === orderId);

            if (orderIndex !== -1) {
                allOrders[orderIndex].status = newStatus;
                saveOrders(allOrders);
                loadOrderData(); // Re-render the table to show updated status
                alert(`Order ${orderId} status updated to ${newStatus}.`);
            }
        }
    });

    // Run the password check when the page loads
    checkAdminAccess();
});