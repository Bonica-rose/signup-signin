// Toggle Password
const toggleLoginPassword = document.getElementById("toggleLoginPassword");
if (toggleLoginPassword) {
    toggleLoginPassword.addEventListener("click", function () {
        togglePassword("loginPassword");
    });
}

const togglePasswordBtn = document.getElementById("togglePassword");
if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", function () {
        togglePassword("password");
    });
}

const toggleConfirmPasswordBtn = document.getElementById("toggleConfirmPassword");
if (toggleConfirmPasswordBtn) {
    toggleConfirmPasswordBtn.addEventListener("click", function () {
        togglePassword("confirmPassword");
    });
}

function togglePassword(id) {
    const field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
    field.nextElementSibling.querySelector("i").classList.toggle("fa-eye");
}

// Clear errors on typing
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", function () {
        const errorSpan = this.parentElement.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains("error")) {
        errorSpan.textContent = "";
        }
    });
});

// Signup Validation
const signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let valid = true;

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const city = document.getElementById("city").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        const cityRegex = /^[A-Za-z ]+$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

        // Clear errors
        document.querySelectorAll(".error").forEach(e => e.textContent = "");

        if (name === "") {
            document.getElementById("nameError").textContent = "Name required";
            valid = false;
        }

        if (!emailRegex.test(email)) {
            document.getElementById("emailError").textContent = "Invalid email";
            valid = false;
        }

        if (!phoneRegex.test(phone)) {
            document.getElementById("phoneError").textContent = "Invalid phone";
            valid = false;
        }

        if (!cityRegex.test(city)) {
            document.getElementById("cityError").textContent = "Only alphabets allowed";
            valid = false;
        }

        if (!passwordRegex.test(password)) {
            document.getElementById("passwordError").textContent = "Min 8 chars with letters & numbers";
            valid = false;
        }

        if (password !== confirmPassword) {
            document.getElementById("confirmError").textContent = "Passwords do not match";
            valid = false;
        }

        if (valid) {
            // Store user
            // localStorage.setItem("user", JSON.stringify({ name, email, password }));

            const newUser = { name, email, password };

            // Get existing users
            let users = JSON.parse(localStorage.getItem("users")) || [];

            // Check if user already exists
            const exists = users.some(user => user.email === newUser.email);
            if (exists) {
                document.getElementById("emailError").textContent = "User already exists.";
            } else {
                // Add new user
                users.push(newUser);

                // Save back to localStorage
                localStorage.setItem("users", JSON.stringify(users));
                alert("Signup successful!");
                window.location.href = "signIn.html";
            }            
        }
    });
}

// SignIn Validation
const signinForm = document.getElementById("signinForm");
if (signinForm) {
    signinForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;        

        document.getElementById("loginEmailError").textContent = "";
        document.getElementById("loginPasswordError").textContent = "";

        // Single User Approach
        // const storedUser = JSON.parse(localStorage.getItem("user"));
        // if (!storedUser || storedUser.email !== email) {
        //     document.getElementById("loginEmailError").textContent = "User not found";
        //     return;
        // }
        // if (storedUser.password !== password) {
        //     document.getElementById("loginPasswordError").textContent = "Incorrect password";
        //     return;
        // }

        // Mulitiple User Approach
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const foundUser = users.find(u => u.email === email);
        if (!foundUser) {
            document.getElementById("loginEmailError").textContent = "User not found";
            return;
        }

        if (foundUser.password !== password) {
            document.getElementById("loginPasswordError").textContent = "Incorrect password";
            return;
        }

        if (foundUser) {
            localStorage.setItem("user", JSON.stringify(foundUser)); // current session
            alert("Login successful");
            window.location.href = "index.html"; // Landing Page
        }       
    });
}

// Go Home
const goHomeBtn = document.getElementById("goHomeBtn");
if (goHomeBtn) {
    goHomeBtn.addEventListener("click", goHome);
}
function goHome() {
    localStorage.setItem("guest", "true");
    window.location.href = "index.html";
}