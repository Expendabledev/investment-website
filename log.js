function togglePassword(fieldId) {
    const passwordInput = document.getElementById(fieldId);
    const toggleIcon = passwordInput.nextElementSibling;
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

// Registration form validation
function validateRegistrationForm() {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(elem => {
        elem.textContent = '';
        elem.style.display = 'none';
    });
    
    // Email validation
    const email = document.getElementById('email').value.trim();
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Other field validations...
    // Add your other validations for username, first name, last name, etc.
    
    return isValid;
}

// Login form validation
function validateLoginForm() {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(elem => {
        elem.textContent = '';
        elem.style.display = 'none';
    });
    
    // Email validation
    const email = document.getElementById('email').value.trim();
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Password validation
    const password = document.getElementById('password').value;
    if (!password) {
        showError('passwordError', 'Password is required');
        isValid = false;
    }
    
    return isValid;
}

// Registration form handler
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateRegistrationForm()) {
                return;
            }
            
            const btn = document.querySelector('.create-account-btn');
            if (btn) {
                btn.textContent = 'Creating Account...';
                btn.disabled = true;
            }
            
            // Get form values
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const username = document.getElementById('username').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const country = document.getElementById('country').value;
            const newsletter = document.getElementById('newsletter') ? document.getElementById('newsletter').checked : false;
            
            // Here you would send the data to your backend API
            console.log('Registration data:', {
                email,
                password,
                firstName,
                lastName,
                username,
                phone,
                country,
                newsletter
            });

            // Simulate successful registration
            setTimeout(() => {
                if (btn) {
                    btn.textContent = 'Create Account';
                    btn.disabled = false;
                }
                alert('Account created successfully! You will now be redirected to your dashboard.');
                window.location.href = 'user.html';
            }, 1500);
        });
    }

    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateLoginForm()) {
                return;
            }
            
            const btn = document.querySelector('.login-btn');
            if (btn) {
                btn.textContent = 'Logging in...';
                btn.disabled = true;
            }
            
            // Get form values
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            
            // Here you would send the login request to your backend API
            console.log('Login attempt:', { email, password });

            // Simulate successful login
            setTimeout(() => {
                if (btn) {
                    btn.textContent = 'Login';
                    btn.disabled = false;
                }
                window.location.href = 'user.html';
            }, 1500);
        });
    }
});

// Add smooth focus animations
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('focus', function() {
            if (this.parentElement) {
                this.parentElement.style.transform = 'translateY(-1px)';
            }
        });
        
        input.addEventListener('blur', function() {
            if (this.parentElement) {
                this.parentElement.style.transform = 'translateY(0)';
            }
        });
    });
});

// Handle page visibility
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});