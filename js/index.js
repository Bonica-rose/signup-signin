
const navLinks = document.querySelector(".nav-links");
const authBox = document.querySelector(".auth-box");

if (authBox) {
    const user = JSON.parse(localStorage.getItem("user"));
    const guest = localStorage.getItem("guest");

    const loginBtn = document.querySelector(".login-btn");
    if (loginBtn) loginBtn.remove();

    if (guest && !user) {
        setTimeout(() => {
            window.location.href = "signIn.html";
        }, 9000);
    }

    if (user) {
        authBox.innerHTML = `
            <span class="welcome-text">Hi, ${user.name || "User"}</span>
            <a href="#" id="logoutBtn" class="login-btn">
                <i class="fa fa-sign-out"></i> Logout
            </a>
        `;
    } else if (guest) {
        authBox.innerHTML = `
            <span class="welcome-text">Hi, Guest</span>
            <a href="./signIn.html" class="login-btn">
                <i class="fa fa-user"></i> Login
            </a>
        `;
    } else {
        authBox.innerHTML = `
            <span class="welcome-text">Hi, Guest</span>
            <a href="./signIn.html" class="login-btn">
                <i class="fa fa-user"></i> Login
            </a>
        `;
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("user");
            localStorage.removeItem("guest");
            location.reload();
        });
    }
}

