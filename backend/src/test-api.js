const axios = require('axios');
require('dotenv').config();

const test = async () => {
  console.log("--- Starting Backend Connectivity Test ---");
  const app_id = process.env.ADZUNA_APP_ID;
  const app_key = process.env.ADZUNA_APP_KEY;
  const gemini_key = process.env.GEMINI_API_KEY;

  console.log("Adzuna ID:", app_id ? "OK" : "MISSING");
  console.log("Adzuna Key:", app_key ? "OK" : "MISSING");
  console.log("Gemini Key:", gemini_key ? "OK" : "MISSING");

  try {
    console.log("\nTesting Adzuna API directly...");
    const url = `https://api.adzuna.com/v1/api/jobs/us/search/1`;
    const response = await axios.get(url, {
      params: { app_id, app_key, what: "developer", results_per_page: 1 }
    });
    console.log("Adzuna Response Status:", response.status);
    console.log("Jobs found:", response.data.results.length);

    console.log("\nTesting Gemini API directly...");
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${gemini_key}`;
    const geminiRes = await axios.post(geminiUrl, {
      contents: [{ parts: [{ text: "Hello" }] }]
    });
    console.log("Gemini Response Status:", geminiRes.status);
    console.log("Gemini Output:", geminiRes.data.candidates[0].content.parts[0].text);

  } catch (err) {
    console.error("\nERROR DETECTED:");
    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Data:", JSON.stringify(err.response.data));
    } else {
      console.error("Message:", err.message);
    }
  }
};

test();
