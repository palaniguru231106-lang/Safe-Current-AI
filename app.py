
from flask import Flask, render_template, jsonify, request
from datetime import datetime

app = Flask(__name__)

# Store latest sensor readings
sensor_data = {
    "temperature": 0,
    "gas": 0,
    "voltage": 0,
    "current": 0,
    "status": "Waiting for ESP32",
    "relay": "OFF",
    "last_updated": "Not received"
}

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/sensor-data", methods=["GET"])
def get_sensor_data():
    return jsonify(sensor_data)

@app.route("/api/update", methods=["POST"])
def update_sensor_data():
    global sensor_data

    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    required = ["temperature", "gas", "voltage", "current"]

    if not all(key in data for key in required):
        return jsonify({"error": "Missing sensor values"}), 400

    try:
        temperature = float(data["temperature"])
        gas = float(data["gas"])
        voltage = float(data["voltage"])
        current = float(data["current"])
    except (TypeError, ValueError):
        return jsonify({"error": "Sensor values must be numbers"}), 400

    sensor_data = {
        "temperature": temperature,
        "gas": gas,
        "voltage": voltage,
        "current": current,
        "status": str(data.get("status", "Unknown")),
        "relay": str(data.get("relay", "Unknown")),
        "last_updated": datetime.now().strftime("%d-%m-%Y %H:%M:%S")
    }

    return jsonify({
        "message": "Sensor data updated successfully",
        "data": sensor_data
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
