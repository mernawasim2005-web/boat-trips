import { collection, getDocs } 
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import { db } from "./firebase.js";

const tripContainer = document.getElementById("trip-container");

try {
    const snapshot = await getDocs(collection(db, "trips"));

    if (snapshot.empty) {
        tripContainer.innerHTML = "<p>No trips available right now.</p>";
    }

    snapshot.forEach((doc) => {
        const trip = doc.data();

        tripContainer.innerHTML += `
            <div class="trip-card">
                <h2>${trip.name}</h2>
                <a href="trips-details.html?id=${doc.id}" class="view-btn">
                    View Details
                </a>
            </div>
        `;
    });
} catch (error) {
    console.error("Error loading trips:", error);
    tripContainer.innerHTML = "<p>Failed to load trips. Please try again later.</p>";
}