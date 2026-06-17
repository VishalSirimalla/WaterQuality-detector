function checkWaterQuality() {
    let ph = document.getElementById("ph").value;
    let turbidity = document.getElementById("turbidity").value;
    let tds = document.getElementById("tds").value;

    let result = document.getElementById("result");

    if (ph === "" || turbidity === "" || tds === "") {
        result.innerHTML = "⚠️ Please enter all values";
        result.style.color = "orange";
        return;
    }

    ph = parseFloat(ph);
    turbidity = parseFloat(turbidity);
    tds = parseFloat(tds);

    // Simple AI logic (rule-based classification)
    if (ph >= 6.5 && ph <= 8.5 && turbidity < 5 && tds < 500) {
        result.innerHTML = "✅ Water Quality: GOOD";
        result.style.color = "green";
    }
    else if (
        (ph >= 6 && ph <= 9) &&
        (turbidity >= 5 && turbidity <= 10) &&
        (tds >= 500 && tds <= 1000)
    ) {
        result.innerHTML = "⚠️ Water Quality: MODERATE";
        result.style.color = "orange";
    }
    else {
        result.innerHTML = "❌ Water Quality: POOR";
        result.style.color = "red";
    }
}
