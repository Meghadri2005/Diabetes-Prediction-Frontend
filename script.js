const form = document.getElementById("predictionForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    // Collect form data
    const data = {

        Pregnancies: Number(document.getElementById("Pregnancies").value),

        Glucose: Number(document.getElementById("Glucose").value),

        BloodPressure: Number(document.getElementById("BloodPressure").value),

        SkinThickness: Number(document.getElementById("SkinThickness").value),

        Insulin: Number(document.getElementById("Insulin").value),

        BMI: Number(document.getElementById("BMI").value),

        DiabetesPedigreeFunction: Number(
            document.getElementById("DiabetesPedigreeFunction").value
        ),

        Age: Number(document.getElementById("Age").value)

    };

    // ==========================
    // Input Validation
    // ==========================

    if (data.Pregnancies < 0 || data.Pregnancies > 20) {
        result.className = "result danger";
        result.innerHTML = "❌ Pregnancies must be between 0 and 20.";
        return;
    }

    if (data.Glucose <= 0 || data.Glucose > 300) {
        result.className = "result danger";
        result.innerHTML = "❌ Glucose must be between 1 and 300.";
        return;
    }

    if (data.BloodPressure <= 0 || data.BloodPressure > 200) {
        result.className = "result danger";
        result.innerHTML = "❌ Blood Pressure must be between 1 and 200.";
        return;
    }

    if (data.SkinThickness < 0 || data.SkinThickness > 100) {
        result.className = "result danger";
        result.innerHTML = "❌ Skin Thickness must be between 0 and 100.";
        return;
    }

    if (data.Insulin < 0 || data.Insulin > 900) {
        result.className = "result danger";
        result.innerHTML = "❌ Insulin must be between 0 and 900.";
        return;
    }

    if (data.BMI <= 0 || data.BMI > 70) {
        result.className = "result danger";
        result.innerHTML = "❌ BMI must be between 1 and 70.";
        return;
    }

    if (
        data.DiabetesPedigreeFunction < 0 ||
        data.DiabetesPedigreeFunction > 3
    ) {
        result.className = "result danger";
        result.innerHTML = "❌ Diabetes Pedigree Function must be between 0 and 3.";
        return;
    }

    if (data.Age <= 0 || data.Age > 120) {
        result.className = "result danger";
        result.innerHTML = "❌ Age must be between 1 and 120.";
        return;
    }

    // ==========================
    // Loading Message
    // ==========================

    result.className = "result";
    result.innerHTML = "⏳ Predicting... Please wait...";

    try {

        const response = await fetch("https://diabetes-prediction-backend-63el.onrender.com/predict", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const prediction = await response.json();

        if (prediction.prediction === "Diabetic") {

            result.className = "result danger";

            result.innerHTML = `
                <h2>🩺 ${prediction.prediction}</h2>
                <p><strong>Confidence:</strong> ${prediction.confidence}%</p>
            `;

        } else {

            result.className = "result success";

            result.innerHTML = `
                <h2>✅ ${prediction.prediction}</h2>
                <p><strong>Confidence:</strong> ${prediction.confidence}%</p>
            `;

        }

    } catch (error) {

        console.error(error);

        result.className = "result danger";

        result.innerHTML = `
            <h2>❌ Server Error</h2>
            <p>Unable to connect to the Flask backend.</p>
        `;

    }

});
