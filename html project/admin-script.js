document.addEventListener('DOMContentLoaded', () => {
    const adminPassword = 'adminabhishek'; // Hardcoded admin password
    const userTableContainer = document.getElementById('user-table-container');

    const checkAdminAccess = () => {        
        const enteredPassword = prompt('Please enter the admin password:');

        if (enteredPassword === adminPassword) {
            // Don't store session state, so it asks every time
            loadAdminData();
        } else {
            alert('Incorrect password. Access denied.');
            window.location.href = 'shop.html';
        }
    };

    // Function to load both user data and subscriber data
    const loadAdminData = () => {
        loadUserData();
        loadSubscribersData();
    };

    const loadUserData = () => {
        const container = userTableContainer;
        const users = JSON.parse(localStorage.getItem('users')) || [];

        if (users.length === 0) {
            container.innerHTML = '<p>No users have registered yet.</p>';
            return;
        }

        let tableHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>Full Name</th>
                        <th>Address</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
        `;

        users.forEach(user => {
            const profile = user.profile || {};
            tableHTML += `
                <tr>
                    <td>${user.email}</td>
                    <td>${profile.name || 'N/A'}</td>
                    <td>${profile.address || 'N/A'}</td>
                    <td>${profile.phone || 'N/A'}</td>
                </tr>
            `;
        });

        tableHTML += '</tbody></table>';
        container.innerHTML = tableHTML;
    };

    const loadSubscribersData = () => {
        const subscribersContainer = document.getElementById('subscribers-list-container');
        const subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];

        if (!subscribersContainer) return; // Exit if the container is not on the page

        if (subscribers.length === 0) {
            subscribersContainer.innerHTML = '<p>No one has subscribed yet.</p>';
            return;
        }

        let listHTML = '<ul class="subscribers-list">';
        subscribers.forEach(email => {
            listHTML += `<li>${email}</li>`;
        });
        listHTML += '</ul>';

        subscribersContainer.innerHTML = listHTML;
    };

    // Run the password check when the page loads
    checkAdminAccess();
});