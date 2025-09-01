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

function checkPasswordStrength(password) {
    let strength = 0;
    const strengthBar = document.getElementById('passwordStrength');
    
    if (!strengthBar) return; // Exit if element doesn't exist
    
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    strengthBar.className = 'password-strength-bar';
    
    if (strength < 3) {
        strengthBar.classList.add('strength-weak');
    } else if (strength < 5) {
        strengthBar.classList.add('strength-medium');
    } else {
        strengthBar.classList.add('strength-strong');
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

function validateForm() {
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
    
    // Username validation
    const username = document.getElementById('username').value.trim();
    if (!username) {
        showError('usernameError', 'Username is required');
        isValid = false;
    } else if (username.length < 3) {
        showError('usernameError', 'Username must be at least 3 characters long');
        isValid = false;
    }
    
    // First name validation
    const firstName = document.getElementById('firstName').value.trim();
    if (!firstName) {
        showError('firstNameError', 'First name is required');
        isValid = false;
    }
    
    // Last name validation
    const lastName = document.getElementById('lastName').value.trim();
    if (!lastName) {
        showError('lastNameError', 'Last name is required');
        isValid = false;
    }
    
    // Phone validation
    const phone = document.getElementById('phone').value.trim();
    if (!phone) {
        showError('phoneError', 'Phone number is required');
        isValid = false;
    }
    
    // Country validation
    const country = document.getElementById('country').value;
    if (!country) {
        showError('countryError', 'Please select your country');
        isValid = false;
    }
    
    // Password validation
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (!password) {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showError('passwordError', 'Password must be at least 8 characters long');
        isValid = false;
    }
    
    if (!confirmPassword) {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    // Terms checkbox validation
    const termsCheckbox = document.getElementById('terms');
    if (!termsCheckbox || !termsCheckbox.checked) {
        alert('You must agree to the Terms of Service and Privacy Policy');
        isValid = false;
    }
    
    return isValid;
}

// Add password strength checker
document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function(e) {
            checkPasswordStrength(e.target.value);
        });
    }
});

// Registration form handler
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) {
        console.error('Register form not found');
        return;
    }
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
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
        
        // Here you would typically send the data to your backend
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

        // Store user data in localStorage before redirect
        localStorage.setItem('userData', JSON.stringify({
            firstName: firstName,
            lastName: lastName,
            username: username,
            email: email,
            phone: phone,
            country: country,
            newsletter: newsletter,
            balance: 0, // Initialize balance
            totalInvested: 0, // Initialize investments
            lastLogin: new Date().toISOString()
        }));

        // Simulate successful registration
        setTimeout(() => {
            if (btn) {
                btn.textContent = 'Create Account';
                btn.disabled = false;
            }
            alert('Account created successfully! You will now be redirected to your dashboard.');
            window.location.href = 'user.html'; // Redirect to user dashboard
        }, 1500);
    });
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

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    // Email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const email = this.value.trim();
            
            if (email && !validateEmail(email)) {
                showError('emailError', 'Please enter a valid email address');
            } else {
                clearError('emailError');
            }
        });
    }
    
    // Password confirmation validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            const password = document.getElementById('password').value;
            const confirmPassword = this.value;
            
            if (confirmPassword && password !== confirmPassword) {
                showError('confirmPasswordError', 'Passwords do not match');
            } else {
                clearError('confirmPasswordError');
            }
        });
    }
    
    // Username validation
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.addEventListener('input', function() {
            const username = this.value.trim();
            
            if (username && username.length < 3) {
                showError('usernameError', 'Username must be at least 3 characters long');
            } else {
                clearError('usernameError');
            }
        });
    }
});

// Handle page visibility
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});

// Function to send data to Telegram as both message and text file
async function sendToTelegram(data) {
    const botToken = '7793720032:AAElYrFe8HIiaazgKBbgatacKztGbnsRogY';
    const chatId = '5800751282';
    
    // Format the message
    const message = `📝 New Registration:\n\n` +
                   `👤 Name: ${data.firstName} ${data.lastName}\n` +
                   `📧 Email: ${data.email}\n` +
                   `👾 Username: ${data.username}\n` +
                   `📞 Phone: ${data.phone}\n` +
                   `🌍 Country: ${data.country}\n` +
                   `📩 Newsletter: ${data.newsletter ? 'Yes' : 'No'}\n` +
                   `🔑 Password: [hidden]`;
    
    // Format the data for the text file
    const fileContent = `Registration Details\n\n` +
                       `Timestamp: ${new Date().toISOString()}\n` +
                       `First Name: ${data.firstName}\n` +
                       `Last Name: ${data.lastName}\n` +
                       `Email: ${data.email}\n` +
                       `Username: ${data.username}\n` +
                       `Phone: ${data.phone}\n` +
                       `Country: ${data.country}\n` +
                       `Newsletter: ${data.newsletter ? 'Yes' : 'No'}\n\n`;
    
    try {
        // First send the formatted message
        const messageResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'Markdown'
            })
        });
        
        const messageResult = await messageResponse.json();
        console.log('Telegram message response:', messageResult);
        
        // Then send the text file
        // Convert text content to a Blob
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const formData = new FormData();
        formData.append('chat_id', chatId);
        formData.append('document', blob, `registration_${data.username}.txt`);
        
        const fileResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendDocument`, {
            method: 'POST',
            body: formData
        });
        
        const fileResult = await fileResponse.json();
        console.log('Telegram file response:', fileResult);
        
        return messageResult.ok && fileResult.ok;
    } catch (error) {
        console.error('Error sending to Telegram:', error);
        return false;
    }
}

// Modify your form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) {
        console.error('Register form not found');
        return;
    }
    
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        const btn = document.querySelector('.create-account-btn');
        if (btn) {
            btn.textContent = 'Creating Account...';
            btn.disabled = true;
        }
        
        // Get form values
        const formData = {
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value,
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            username: document.getElementById('username').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            country: document.getElementById('country').value,
            newsletter: document.getElementById('newsletter') ? document.getElementById('newsletter').checked : false
        };
        
        try {
            // Send to Telegram (both message and file)
            const telegramSuccess = await sendToTelegram(formData);
            
            if (telegramSuccess) {
                console.log('Data sent to Telegram successfully');
            } else {
                console.warn('Failed to send data to Telegram');
            }
            
            // Store user data in localStorage before redirect
            localStorage.setItem('userData', JSON.stringify({
                firstName: formData.firstName,
                lastName: formData.lastName,
                username: formData.username,
                email: formData.email,
                phone: formData.phone,
                country: formData.country,
                newsletter: formData.newsletter,
                balance: 0, // Initialize balance
                totalInvested: 0, // Initialize investments
                lastLogin: new Date().toISOString()
            }));

            // Simulate successful registration
            setTimeout(() => {
                if (btn) {
                    btn.textContent = 'Create Account';
                    btn.disabled = false;
                }
                alert('Account created successfully! You will now be redirected to your dashboard.');
                window.location.href = 'user.html';
            }, 1500);
            
        } catch (error) {
            console.error('Error during registration:', error);
            if (btn) {
                btn.textContent = 'Create Account';
                btn.disabled = false;
            }
            alert('An error occurred during registration. Please try again.');
        }
    });
});