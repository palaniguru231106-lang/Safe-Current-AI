
async function updateDashboard() {
    try {
        const response = await fetch("/api/sensor-data");

        if (!response.ok) {
            throw new Error("Unable to fetch sensor data");
        }

        const data = await response.json();

        document.getElementById("temperature").textContent =
            data.temperature;

        document.getElementById("gas").textContent =
            data.gas;

        document.getElementById("voltage").textContent =
            data.voltage;

        document.getElementById("current").textContent =
            data.current;

        document.getElementById("systemStatus").textContent =
            data.status;

        document.getElementById("relayStatus").textContent =
            data.relay;

        document.getElementById("lastUpdated").textContent =
            data.last_updated;

        const alertMessage =
            document.getElementById("alertMessage");

        const systemStatus =
            document.getElementById("systemStatus");

        if (data.status.toLowerCase() === "normal") {
            alertMessage.textContent =
                "All electrical parameters are within the configured limits.";

            alertMessage.style.color = "#29965a";
            systemStatus.style.color = "#29965a";
        } else if (data.status.toLowerCase() === "hazard") {
            alertMessage.textContent =
                "Warning! Electrical hazard detected. Check the system immediately.";

            alertMessage.style.color = "#dc2626";
            systemStatus.style.color = "#dc2626";
        } else {
            alertMessage.textContent =
                "Waiting for live sensor readings from ESP32.";

            alertMessage.style.color = "#777777";
        }

    } catch (error) {
        console.error("Dashboard Error:", error);

        document.getElementById("alertMessage").textContent =
            "Backend connection unavailable.";
    }
}

// Update readings every 2 seconds
updateDashboard();
setInterval(updateDashboard, 2000);
