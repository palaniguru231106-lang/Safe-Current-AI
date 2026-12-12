
async function updateDashboard() {
    try {
        const response = await fetch("/api/sensor-data");

        if (!response.ok) {
            throw new Error("Unable to fetch sensor data");
        }

        const data = await response.json();

        // DISPLAY SENSOR VALUES
        const temperature = Number(data.temperature);
        const gas = Number(data.gas);
        const voltage = Number(data.voltage);
        const current = Number(data.current);

        document.getElementById("temperature").textContent =
            temperature < 0 ? "Sensor Error" : temperature;

        document.getElementById("gas").textContent = data.gas;
        document.getElementById("voltage").textContent = data.voltage;
        document.getElementById("current").textContent = data.current;

        document.getElementById("relayStatus").textContent = data.relay;
        document.getElementById("lastUpdated").textContent = data.last_updated;

        // SENSOR HAZARD CONDITIONS
        const temperatureHazard =
            temperature < 0 || temperature >= 50;

        const gasHazard =
            gas >= 3800;

        const voltageHazard =
            voltage < 200 || voltage > 250;

        const currentHazard =
            current >= 15;

        // UPDATE INDIVIDUAL SENSOR CARDS
        function updateCard(cardId, isHazard) {
            const card = document.getElementById(cardId);

            card.classList.toggle("sensor-hazard", isHazard);
            card.classList.toggle("sensor-normal", !isHazard);
        }

        updateCard("temperatureCard", temperatureHazard);
        updateCard("gasCard", gasHazard);
        updateCard("voltageCard", voltageHazard);
        updateCard("currentCard", currentHazard);

        // OVERALL SYSTEM STATUS
        const systemStatus = document.getElementById("systemStatus");
        const alertMessage = document.getElementById("alertMessage");

        const hazardDetected =
            temperatureHazard ||
            gasHazard ||
            voltageHazard ||
            currentHazard;

        if (hazardDetected) {
            systemStatus.textContent = "HAZARD";
            systemStatus.className = "status-hazard";

            alertMessage.textContent =
                "Warning! Electrical hazard detected.";
            alertMessage.style.color = "#b91c1c";

        } else {
            systemStatus.textContent = "NORMAL";
            systemStatus.className = "status-normal";

            alertMessage.textContent =
                "All electrical parameters are within safe limits.";
            alertMessage.style.color = "#087a35";
        }

    } catch (error) {
        console.error("Dashboard Error:", error);

        document.getElementById("alertMessage").textContent =
            "Backend connection unavailable.";
    }
}

updateDashboard();
setInterval(updateDashboard, 2000);
