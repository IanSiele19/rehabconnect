/* ========================================
   RehabConnect - JavaScript Functionality
   ======================================== */

// ========================================
// Mobile Menu Toggle
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu) {
                navMenu.style.display = 'none';
            }
        });
    });
});

// ========================================
// Password Visibility Toggle
// ========================================

function togglePassword() {
    const passwordField = document.getElementById('password');
    const toggleBtn = event.target;
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordField.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

function toggleRegPassword() {
    const passwordField = document.getElementById('regPassword');
    const toggleBtn = event.target;
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordField.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

function toggleConfirmPassword() {
    const passwordField = document.getElementById('confirmPassword');
    const toggleBtn = event.target;
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordField.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

// ========================================
// Login Form Validation
// ========================================

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // Clear previous errors
        document.getElementById('emailError').textContent = '';
        document.getElementById('passwordError').textContent = '';
        
        let isValid = true;
        
        // Validate email
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            document.getElementById('passwordError').textContent = 'Password is required';
            isValid = false;
        } else if (password.length < 6) {
            document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
            isValid = false;
        }
        
        // If valid, show success message
        if (isValid) {
            document.getElementById('successMessage').style.display = 'block';
            setTimeout(() => {
                alert('Login successful! Redirecting to dashboard...');
                // In a real application, you would redirect to the dashboard
                // window.location.href = '/dashboard';
            }, 1500);
        }
    });
}

// ========================================
// Register Form Validation
// ========================================

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('regPassword').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        const userType = document.getElementById('userType').value;
        const terms = document.querySelector('input[name="terms"]').checked;
        
        // Clear previous errors
        clearRegisterErrors();
        
        let isValid = true;
        
        // Validate first name
        if (!firstName) {
            document.getElementById('firstNameError').textContent = 'First name is required';
            isValid = false;
        }
        
        // Validate last name
        if (!lastName) {
            document.getElementById('lastNameError').textContent = 'Last name is required';
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            document.getElementById('regEmailError').textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('regEmailError').textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // Validate phone
        if (!phone) {
            document.getElementById('phoneError').textContent = 'Phone number is required';
            isValid = false;
        } else if (!isValidPhone(phone)) {
            document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            document.getElementById('regPasswordError').textContent = 'Password is required';
            isValid = false;
        } else if (password.length < 8) {
            document.getElementById('regPasswordError').textContent = 'Password must be at least 8 characters';
            isValid = false;
        }
        
        // Validate confirm password
        if (!confirmPassword) {
            document.getElementById('confirmPasswordError').textContent = 'Please confirm your password';
            isValid = false;
        } else if (password !== confirmPassword) {
            document.getElementById('confirmPasswordError').textContent = 'Passwords do not match';
            isValid = false;
        }
        
        // Validate user type
        if (!userType) {
            document.getElementById('userTypeError').textContent = 'Please select a user type';
            isValid = false;
        }
        
        // Validate terms
        if (!terms) {
            document.getElementById('termsError').textContent = 'You must agree to the terms';
            isValid = false;
        }
        
        // If valid, show success message
        if (isValid) {
            document.getElementById('regSuccessMessage').style.display = 'block';
            setTimeout(() => {
                alert('Account created successfully! Redirecting to login...');
                // In a real application, you would redirect to login
                // window.location.href = '/login';
            }, 1500);
        }
    });
}

// ========================================
// Helper Functions
// ========================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Kenyan phone number format: +254 or 0 followed by 9 digits
    const phoneRegex = /^(\+254|0)[0-9]{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function clearRegisterErrors() {
    document.getElementById('firstNameError').textContent = '';
    document.getElementById('lastNameError').textContent = '';
    document.getElementById('regEmailError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('regPasswordError').textContent = '';
    document.getElementById('confirmPasswordError').textContent = '';
    document.getElementById('userTypeError').textContent = '';
    document.getElementById('termsError').textContent = '';
}

// ========================================
// Smooth Scrolling for Anchor Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Active Navigation Link
// ========================================

function setActiveNavLink() {
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentLocation || 
            (currentLocation === '/' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Call on page load
window.addEventListener('load', setActiveNavLink);

// ========================================
// Social Login Buttons
// ========================================

const socialButtons = document.querySelectorAll('.social-btn');
socialButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const provider = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
        alert(`${provider} login functionality would be implemented here`);
    });
});

// ========================================
// Form Input Focus Effects
// ========================================

const formInputs = document.querySelectorAll('input, select, textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#1e8449';
        this.style.boxShadow = '0 0 5px rgba(30, 132, 73, 0.2)';
    });
    
    input.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
        this.style.boxShadow = 'none';
    });
});

// ========================================
// Scroll Animation for Cards
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
const cards = document.querySelectorAll('.problem-card, .solution-card, .feature-item, .info-card');
cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ========================================
// Responsive Navigation
// ========================================

window.addEventListener('resize', function() {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth > 768 && navMenu) {
        navMenu.style.display = 'flex';
    }
});

// ========================================
// Console Message
// ========================================

console.log('%cRehabConnect - A Digital Bridge for Recovery and Re-integration', 'color: #1e8449; font-size: 16px; font-weight: bold;');
console.log('%cBuilding a better future for Kenya\'s recovery community', 'color: #666; font-size: 12px;');
