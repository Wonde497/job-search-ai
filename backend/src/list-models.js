const axios = require('axios');
require('dotenv').config();

const gemini_key = process.env.GEMINI_API_KEY;

async function listModels() {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${gemini_key}`;
    const response = await axios.get(url);
    console.log("--- Available Gemini Models ---");
    response.data.models.forEach(m => {
      console.log(`Name: ${m.name}`);
    });
  } catch (error) {
    if (error.response) {
      console.error("Error Status:", error.response.status);
      console.error("Error Data:", JSON.stringify(error.response.data));
    } else {
      console.error("Error:", error.message);
    }
  }
}

listModels();
