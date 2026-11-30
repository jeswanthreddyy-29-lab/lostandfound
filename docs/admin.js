
const API_URL = "/api";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

// Check admin login
if (!token || !user || user.role !== "admin") {
    alert("Admin access required. Please login as admin.");
    window.location.href = "login.html";
}

// Load dashboard data
async function loadDashboard() {
    try {
        const [itemsResponse, claimsResponse] = await Promise.all([
            fetch(`${API_URL}/items`),
            fetch(`${API_URL}/claims`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
        ]);

        if (claimsResponse.status === 401 || claimsResponse.status === 403) {
            alert("You are not authorized to access the admin dashboard.");
            window.location.href = "login.html";
            return;
        }

        if (!itemsResponse.ok || !claimsResponse.ok) {
            throw new Error("Unable to load dashboard data");
        }

        const items = await itemsResponse.json();
        const claims = await claimsResponse.json();

        document.getElementById("totalItems").textContent = items.length;
        document.getElementById("totalClaims").textContent = claims.length;

        document.getElementById("pendingClaims").textContent =
            claims.filter(claim => claim.status === "Pending").length;

        document.getElementById("approvedClaims").textContent =
            claims.filter(claim => claim.status === "Approved").length;

        displayClaims(claims);

    } catch (error) {
        document.getElementById("claimsContainer").textContent =
            "Unable to load dashboard: " + error.message;

        console.error(error);
    }
}

// Display all claims
function displayClaims(claims) {
    const container = document.getElementById("claimsContainer");
    container.innerHTML = "";

    if (claims.length === 0) {
        container.textContent = "No claims submitted yet.";
        return;
    }

    claims.forEach(claim => {
        const card = document.createElement("div");
        card.className = "claim-card";

        const itemName = claim.itemId
            ? claim.itemId.name
            : "Item unavailable";

        const details = document.createElement("div");
        details.innerHTML = `
            <h3>Claimant: ${escapeHTML(claim.claimantName)}</h3>
            <p>Email: ${escapeHTML(claim.email)}</p>
            <p>Item: ${escapeHTML(itemName)}</p>
            <p>Message: ${escapeHTML(claim.message)}</p>
            <p>Status: <strong>${escapeHTML(claim.status)}</strong></p>
        `;

        card.appendChild(details);

        if (claim.status === "Pending") {
            const approveButton = document.createElement("button");
            approveButton.textContent = "Approve";
            approveButton.className = "approve-btn";
            approveButton.addEventListener("click", () => {
                updateClaimStatus(claim._id, "Approved");
            });

            const rejectButton = document.createElement("button");
            rejectButton.textContent = "Reject";
            rejectButton.className = "reject-btn";
            rejectButton.addEventListener("click", () => {
                updateClaimStatus(claim._id, "Rejected");
            });

            card.append(approveButton, rejectButton);
        }

        container.appendChild(card);
    });
}

// Safely display text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Approve or reject a claim
async function updateClaimStatus(claimId, status) {
    try {
        const response = await fetch(
            `${API_URL}/claims/${claimId}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to update claim");
        }

        alert(result.message);
        loadDashboard();

    } catch (error) {
        alert(error.message);
    }
}

// Logout
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// Start dashboard
if (token && user && user.role === "admin") {
    loadDashboard();
}
