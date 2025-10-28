document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    const signupContainer = document.getElementById('signup-container');
    const loginContainer = document.getElementById('login-container');
    const showLoginLink = document.getElementById('show-login-link');
    const showSignupLink = document.getElementById('show-signup-link');

    // --- View Toggling Logic ---

    // Switch to Login view
    if (showLoginLink) {
        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            signupContainer.classList.add('hidden');
            loginContainer.classList.remove('hidden');
        });
    }
    // Switch back to Sign Up view
    if (showSignupLink) {
        showSignupLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginContainer.classList.add('hidden');
            signupContainer.classList.remove('hidden');
        });
    }
    // Handle Sign Up
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const name = document.getElementById('signup-name').value;
            const phone = document.getElementById('signup-phone').value;

            // Get existing users or initialize an empty array
            let users = JSON.parse(localStorage.getItem('users')) || [];

            // Check if user already exists
            if (users.some(user => user.email === email)) {
                alert('An account with this email already exists.');
                return;
            }

            // Add new user
            users.push({
                email,
                password,
                profile: {
                    name: name,
                    phone: phone
                }
            });

            // Save back to localStorage
            localStorage.setItem('users', JSON.stringify(users));

            alert('Account created successfully! Please log in.');
            signupForm.reset();

            // Automatically switch to the login form after signing up
            signupContainer.classList.add('hidden');
            loginContainer.classList.remove('hidden');
        });
    }

    // Handle Login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Use localStorage to keep the user logged in across sessions
                localStorage.setItem('loggedIn', 'true');
                // Store the current user's email to identify them on other pages
                localStorage.setItem('currentUserEmail', email);

                window.location.href = 'shop.html'; // Redirect to shop page
            } else {
                alert('Invalid email or password.');
            }
        });
    }
});