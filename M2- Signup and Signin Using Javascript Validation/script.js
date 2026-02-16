// Show / Hide Password
function togglePassword(fieldId, icon) {
    let field = document.getElementById(fieldId);

    if (field.type === "password") {
        field.type = "text";
        icon.classList.remove("bi-eye-slash");
        icon.classList.add("bi-eye");
    } else {
        field.type = "password";
        icon.classList.remove("bi-eye");
        icon.classList.add("bi-eye-slash");
    }
}


// Signup Function
function signup() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value.trim();
    let confirm = document.getElementById("confirmPassword").value.trim();
    let error = document.getElementById("signupError");

    error.innerHTML = "";

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

    if (!name || !email || !password || !confirm) {
        error.innerHTML = "All fields are required.";
        return;
    }

    if (!email.match(emailPattern)) {
        error.innerHTML = "Enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        error.innerHTML = "Password must be at least 6 characters.";
        return;
    }

    if (password !== confirm) {
        error.innerHTML = "Passwords do not match.";
        return;
    }

    // Save data in LocalStorage
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Signup Successful! Please SignIn.");
    window.location.href = "signin.html";
}


// Signin Function
function signin() {

    let email = document.getElementById("signinEmail").value.trim();
    let password = document.getElementById("signinPassword").value.trim();
    let error = document.getElementById("signinError");

    error.innerHTML = "";

    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");

    if (!email || !password) {
        error.innerHTML = "All fields are required.";
        return;
    }

    if (email === storedEmail && password === storedPassword) {
        alert("Login Successful!");
    } else {
        error.innerHTML = "Invalid Email or Password.";
    }
}
