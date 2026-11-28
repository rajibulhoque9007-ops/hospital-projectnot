const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullname").value;
    const email = document.getElementById("registerEmail").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Password does not match!");
        return;
    }

    // Create User Object
    const user = {
        fullName: fullName,
        email: email,
        phone: phone,
        password: password
    };

    // Save to Local Storage
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    // Clear Form
    registerForm.reset();

    // Go to Login Page
    window.location.href = "login.html";

});