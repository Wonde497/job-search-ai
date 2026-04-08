import axios from 'axios';
import { fetchJobs } from './services/jobApiService';
import { summarizeJob } from './services/geminiService';
import dotenv from 'dotenv';

dotenv.config();

const test = async () => {
  console.log("--- Starting Backend Test ---");
  console.log("Checking Adzuna Key:", process.env.ADZUNA_APP_ID ? "Found" : "Missing");
  console.log("Checking Gemini Key:", process.env.GEMINI_API_KEY ? "Found" : "Missing");

  try {
    console.log("\n1. Testing Adzuna API...");
    const jobs = await fetchJobs("developer", "");
    console.log(`Jobs found: ${jobs.length}`);
    
    if (jobs.length > 0) {
      console.log("\n2. Testing Gemini AI Summarization...");
      const summary = await summarizeJob(jobs[0].description);
      console.log("Summary success:", summary.substring(0, 50) + "...");
    } else {
      console.log("Skipping Gemini test because no jobs were found.");
    }
  } catch (err: any) {
    console.error("Test failed:", err.message);
  }
};

test();
