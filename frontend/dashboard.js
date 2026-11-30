
const token = localStorage.getItem("token");

let user = null;

// Safely read logged-in user details
try {
    user = JSON.parse(localStorage.getItem("user"));
} catch (error) {
    console.error("Invalid user session:", error);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
}

if (!token || !user) {
    alert("Please login first!");
    window.location.href = "login.html";
} else if (user.role === "admin") {
    window.location.href = "admin.html";
} else {
    document.getElementById("studentName").textContent =
        "Name: " + user.name;

    document.getElementById("studentEmail").textContent =
        "Email: " + user.email;

    document.getElementById("studentRole").textContent =
        "Role: " + user.role;
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", function(event) {
    event.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    window.location.href = "login.html";
});
