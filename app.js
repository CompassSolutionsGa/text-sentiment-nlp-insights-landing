async function analyze() {
    const text = document.getElementById("inputText").value.trim();
    const apiKey = document.getElementById("apiKey").value.trim();
    const mode = document.getElementById("mode").value;

    if (!text) return alert("Enter text to analyze.");
    if (!apiKey) return alert("Enter your RapidAPI key.");

    const endpoint =
        mode === "basic"
            ? "https://text-sentiment-nlp-insights-api.p.rapidapi.com/v1/basic"
            : "https://text-sentiment-nlp-insights-api.p.rapidapi.com/v1/advanced";

    const options = {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "X-RapidAPI-Key": apiKey,
            "X-RapidAPI-Host": "text-sentiment-nlp-insights-api.p.rapidapi.com"
        },
        body: JSON.stringify({ text })
    };

    try {
        const res = await fetch(endpoint, options);
        const data = await res.json();
        document.getElementById("output").textContent = JSON.stringify(data, null, 2);

    } catch (err) {
        document.getElementById("output").textContent = "Error: " + err.message;
    }
}
