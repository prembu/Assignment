






// Switch login and signup tabs
function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    //visibility
    const forms = document.querySelectorAll('.form-section');
    forms.forEach(f => f.classList.remove('active'));

    if (tab === 'login') {
        document.getElementById('loginForm').classList.add('active');
    } else {
        document.getElementById('signupForm').classList.add('active');
    }
}

// Validate 
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// password strength
function validatePassword(password) {
    return password.length >= 6;
}

//  phone number 
function validatePhone(phone) {
    const regex = /^[\d\s\-\+\(\)]{10,}$/;
    return regex.test(phone);
}

// Show error message 
function showError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.add('error');
    input.classList.remove('success');
    error.classList.add('show');
}

// Hide error 
function hideError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.remove('error');
    input.classList.add('success');
    error.classList.remove('show');
}






// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    let isValid = true;

    
    if (!validateEmail(email)) {
        showError('loginEmail', 'loginEmailError');
        isValid = false;
    } else {
        hideError('loginEmail', 'loginEmailError');
    }

    if (!validatePassword(password)) {
        showError('loginPassword', 'loginPasswordError');
        isValid = false;
    } else {
        hideError('loginPassword', 'loginPasswordError');
    }

    
    if (isValid) {
        alert('Login successful! Welcome back.');
    }
}




// Handle signup form submission
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    let isValid = true;

   
    if (name.length < 2) {
        showError('signupName', 'signupNameError');
        isValid = false;
    } else {
        hideError('signupName', 'signupNameError');
    }

    if (!validateEmail(email)) {
        showError('signupEmail', 'signupEmailError');
        isValid = false;
    } else {
        hideError('signupEmail', 'signupEmailError');
    }

    if (!validatePhone(phone)) {
        showError('signupPhone', 'signupPhoneError');
        isValid = false;
    } else {
        hideError('signupPhone', 'signupPhoneError');
    }

    if (!validatePassword(password)) {
        showError('signupPassword', 'signupPasswordError');
        isValid = false;
    } else {
        hideError('signupPassword', 'signupPasswordError');
    }

    if (password !== confirmPassword) {
        showError('confirmPassword', 'confirmPasswordError');
        isValid = false;
    } else {
        hideError('confirmPassword', 'confirmPasswordError');
    }

    // Show popup message if valid
    if (isValid) {
        const popup = document.getElementById('successPopup');
        popup.classList.add('show');
        
        setTimeout(() => {
            popup.classList.remove('show');
        }, 3000);

        event.target.reset();
    }
}





// Real-time validation for better UX
document.addEventListener('DOMContentLoaded', function() {
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) {
        loginEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showError('loginEmail', 'loginEmailError');
            } else if (this.value) {
                hideError('loginEmail', 'loginEmailError');
            }
        });
    }

    const signupEmail = document.getElementById('signupEmail');
    if (signupEmail) {
        signupEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showError('signupEmail', 'signupEmailError');
            } else if (this.value) {
                hideError('signupEmail', 'signupEmailError');
            }
        });
    }
});
