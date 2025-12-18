// AVAILABLE PARCEL LOCATIONS
const locations = {
    pateros: {
        name: "Pateros",
        map: `<iframe src="https://www.google.com/maps?q=Pateros&output=embed"
                width="100%" height="250" style="border:0;"></iframe>`
    },
    taguig: {
        name: "Taguig",
        map: `<iframe src="https://www.google.com/maps?q=Taguig&output=embed"
                width="100%" height="250" style="border:0;"></iframe>`
    }
};

// MAIN COURIER FUNCTION
function trackParcel() {
    const locationValue = document.getElementById("locationInput").value;
    const deliveryStatus = document.getElementById("deliveryStatus").value;
    const paymentMethod = document.getElementById("paymentMethod").value;

    const result = document.getElementById("trackResult");
    const mapContainer = document.getElementById("mapContainer");

    if (!locationValue) {
        result.innerHTML = "❌ Please select a parcel location.";
        result.style.color = "red";
        return;
    }

    const location = locations[locationValue];

    result.style.color = "black";
    result.innerHTML = `
        <p><strong>📦 Parcel Location:</strong> ${location.name}</p>
        <p><strong>🚚 Delivery Status:</strong> ${deliveryStatus}</p>
        <p><strong>💰 Payment Method:</strong> ${paymentMethod}</p>
        <p><strong>💳 Payment Status:</strong> ${deliveryStatus === "Delivered" ? "Paid" : "Pending"}</p>
    `;

    mapContainer.innerHTML = `
        <h4>Parcel Location Map</h4>
        ${location.map}
    `;

    showUserLocation();
}

// USER LOCATION (GPS)
function showUserLocation() {
    const userDiv = document.getElementById("userLocation");

    if (!navigator.geolocation) {
        userDiv.innerHTML = "Geolocation not supported.";
        return;
    }

    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        userDiv.innerHTML = `
            <h4>Your Current Location</h4>
            <iframe src="https://www.google.com/maps?q=${lat},${lng}&output=embed"
                width="100%" height="250" style="border:0;"></iframe>
        `;
    });
}
