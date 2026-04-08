const axios = require('axios');
require('dotenv').config();

const test = async () => {
  console.log("--- Testing JSearch (RapidAPI) Connection ---");
  const key = (process.env.RAPIDAPI_KEY || "").trim();

  if (!key) {
    console.log("ERROR: RAPIDAPI_KEY is missing in your .env file!");
    return;
  }

  const options = {
    method: 'GET',
    url: 'https://jsearch.p.rapidapi.com/search',
    params: { query: 'Developer in Ethiopia', num_pages: '1' },
    headers: {
      'x-rapidapi-key': key,
      'x-rapidapi-host': 'jsearch.p.rapidapi.com'
    }
  };

  try {
    const response = await axios.request(options);
    console.log("Success! Status:", response.status);
    console.log("Jobs found in Ethiopia:", response.data.data.length);
    console.log("First Job Title:", response.data.data[0].job_title);
  } catch (err) {
    console.log("\nCONNECTION FAILED:");
    if (err.response) {
      console.log("Status Code:", err.response.status);
      console.log("Error Message:", JSON.stringify(err.response.data));
    } else {
      console.log("Error:", err.message);
    }
  }
};

test();
