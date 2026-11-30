
const API_URL = "/api";

const token = localStorage.getItem("token");

let user = null;

try {
    user = JSON.parse(localStorage.getItem("user"));
} catch (error) {
    console.error("Invalid user session");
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

    loadMyItems();
    loadMyClaims();
}

// Load student's reported items
async function loadMyItems() {
    const container = document.getElementById("myItems");

    try {
        const response = await fetch(`${API_URL}/items/my-items`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const items = await response.json();

        if (!response.ok) {
            throw new Error(items.message || "Unable to load items");
        }

        container.innerHTML = "";

        if (items.length === 0) {
            container.textContent = "You haven't reported any items yet.";
            return;
        }

        items.forEach(item => {
            const card = document.createElement("div");
            card.className = "dashboard-card";

            const heading = document.createElement("h4");
            heading.textContent = item.name;

            const details = document.createElement("p");
            details.textContent =
                `Type: ${item.type} | Category: ${item.category}`;

            const location = document.createElement("p");
            location.textContent = "Location: " + item.location;

            const status = document.createElement("p");
            status.textContent = "Status: " + item.status;

            card.append(heading, details, location, status);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = error.message;
        console.error(error);
    }
}

// Load student's submitted claims
async function loadMyClaims() {
    const container = document.getElementById("myClaims");

    try {
        const response = await fetch(`${API_URL}/claims/my-claims`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const claims = await response.json();

        if (!response.ok) {
            throw new Error(claims.message || "Unable to load claims");
        }

        container.innerHTML = "";

        if (claims.length === 0) {
            container.textContent = "You haven't submitted any claims yet.";
            return;
        }

        claims.forEach(claim => {
            const card = document.createElement("div");
            card.className = "dashboard-card";

            const heading = document.createElement("h4");
            heading.textContent =
                claim.itemId ? claim.itemId.name : "Item unavailable";

            const message = document.createElement("p");
            message.textContent = "Message: " + claim.message;

            const status = document.createElement("p");
            status.className = "status";
            status.textContent = "Claim Status: " + claim.status;

            card.append(heading, message, status);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = error.message;
        console.error(error);
    }
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", function(event) {
    event.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    window.location.href = "login.html";
});
