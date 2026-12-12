
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Arial, sans-serif;
}

body {
    background: #f5f8f3;
    color: #263b2d;
}

/* HEADER */
header {
    background: #174d32;
    color: white;
    text-align: center;
    padding: 35px 15px;
}

header h1 {
    font-size: 32px;
    letter-spacing: 2px;
    margin-bottom: 10px;
}

header p {
    color: #d7eadb;
    font-size: 15px;
}

/* MAIN CONTAINER */
.container {
    width: 90%;
    max-width: 1100px;
    margin: 35px auto;
}

/* SYSTEM STATUS */
.status-card {
    background: #ffffff;
    padding: 28px;
    border-radius: 14px;
    margin-bottom: 25px;
    border-left: 6px solid #29965a;
    box-shadow: 0 4px 15px rgba(30, 70, 40, 0.08);
}

.status-card h2 {
    margin-bottom: 15px;
    color: #174d32;
}

.status-card h3 {
    color: #29965a;
    margin-bottom: 12px;
}

.status-card p {
    margin-top: 10px;
    color: #53685a;
}

/* SENSOR GRID */
.sensor-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
}

.sensor-card {
    background: #ffffff;
    padding: 32px 20px;
    border-radius: 14px;
    text-align: center;
    box-shadow: 0 4px 15px rgba(30, 70, 40, 0.08);
    border-bottom: 5px solid #29965a;
    transition: transform 0.3s ease;
}

.sensor-card:hover {
    transform: translateY(-5px);
}

.sensor-card h3 {
    color: #55705c;
    margin-bottom: 18px;
    font-size: 18px;
}

.sensor-card p {
    font-size: 32px;
    font-weight: bold;
    color: #174d32;
}

/* ALERT SECTION */
.alert-card {
    background: #ffffff;
    margin-top: 25px;
    padding: 28px;
    border-radius: 14px;
    border-left: 6px solid #29965a;
    box-shadow: 0 4px 15px rgba(30, 70, 40, 0.08);
}

.alert-card h2 {
    color: #174d32;
    margin-bottom: 14px;
}

.alert-card p {
    color: #53685a;
}

/* FOOTER */
footer {
    background: #174d32;
    color: white;
    text-align: center;
    padding: 20px;
    margin-top: 45px;
}

/* RESPONSIVE DESIGN */
@media (max-width: 600px) {
    .sensor-grid {
        grid-template-columns: 1fr;
    }

    header h1 {
        font-size: 24px;
    }

    .container {
        width: 94%;
    }
}
