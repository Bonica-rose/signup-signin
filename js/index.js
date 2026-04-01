
const navLinks = document.querySelector(".nav-links");

const user = JSON.parse(localStorage.getItem("user"));

if (user) {
const loginBtn = document.querySelector(".login-btn");

if (loginBtn) loginBtn.remove();

const li = document.createElement("li");
li.innerHTML = `
    <a href="#" id="logoutBtn">
    <i class="fa fa-user"></i> Logout
    </a>
`;
navLinks.appendChild(li);

document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    location.reload();
});
}
