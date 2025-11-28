const form = document.getElementById("analyzer-form");
const textInput = document.getElementById("text-input");
const endpointSelect = document.getElementById("endpoint-select");
const apiKeyInput = document.getElementById("api-key-input");
const resultOutput = document.getElementById("result-output");
const analyzeBtn = document.getElementById("analyze-btn");

function prettyPrintJSON(value) {
  try {
    return JSON.stringify(value, null, 2);
  } catch (e) {
    return String(value);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = textInput.value.trim();
  const apiKey = apiKeyInput.value.trim();
  const mode = endpointSelect.value;

  if (!text) {
    resultOutput.textContent = "// Please enter some text to analyze.";
    return;
  }

  if (!apiKey) {
    resultOutput.textContent = "// Please enter your RapidAPI key.";
    return;
  }

  const endpointPath = mode === "basic" ? "/v1/basic" : "/v1/advanced";

  const url =
    "https://text-sentiment-nlp-insights-api.p.rapidapi.com" + endpointPath;

  const headers = {
    "content-type": "application/json",
    "X-RapidAPI-Key": apiKey,
    "X-RapidAPI-Host": "text-sentiment-nlp-insights-api.p.rapidapi.com",
  };

  resultOutput.textContent = "// Calling API...\n";

  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Analyzing...";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ text }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      resultOutput.textContent =
        "// Request failed with status " +
        response.status +
        "\n\n" +
        prettyPrintJSON(data || (await response.text()));
      return;
    }

    resultOutput.textContent = prettyPrintJSON(data);
  } catch (error) {
    resultOutput.textContent =
      "// Error while calling API:\n\n" + String(error);
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze Text";
  }
});
