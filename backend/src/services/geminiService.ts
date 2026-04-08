import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const summarizeJob = async (description: string) => {
  try {
    // Switching to 'gemini-2.0-flash' which we confirmed is available for your key
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `Summarize the following job description into 4 bullet points of key requirements. Use plain text. \n\n${description}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return text.trim() || "AI was able to analyze the job, but the summary was empty.";
  } catch (error: any) {
    console.error("Gemini Summarization Error:", error.message);
    
    // Fallback to another confirmed model if 2.0 fails
    try {
       const fallbackModel = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
       const result = await fallbackModel.generateContent(`Summarize this: ${description}`);
       return (await result.response).text();
    } catch (innerError) {
       return `• AI Error: ${error.message}\n• Please verify your API key at aistudio.google.com.`;
    }
  }
};
