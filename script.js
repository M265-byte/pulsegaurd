function updateData() {

    let heartRate = Math.floor(Math.random() * (120 - 50) + 50);
    let temperature = (Math.random() * (39 - 35) + 35).toFixed(1);
    let activity = Math.floor(Math.random() * 10000);

    document.getElementById("heartRate").innerText = heartRate + " bpm";
    document.getElementById("temperature").innerText = temperature + " °C";
    document.getElementById("activity").innerText = activity + " steps";

    checkAlert(heartRate, temperature);
}

function checkAlert(hr, temp) {

    let alertBox = document.getElementById("alertBox");

    if (hr > 100 || temp > 37.5) {
        alertBox.innerText = "⚠️ Warning: Abnormal health readings!";
        alertBox.style.backgroundColor = "red";
        alertBox.style.color = "white";
    } else {
        alertBox.innerText = "✅ All readings are normal";
        alertBox.style.backgroundColor = "lightgreen";
        alertBox.style.color = "black";
    }
}