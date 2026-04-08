import { Router } from 'express';
import { fetchJobs } from '../services/jobApiService';
import { summarizeJob } from '../services/geminiService';

const router = Router();

router.get('/search', async (req, res) => {
  const { query, location } = req.query;

  console.log(`--- New Search Request: ${query} in ${location} ---`);

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    const jobs = await fetchJobs(query as string, (location as string) || '');

    if (!jobs || jobs.length === 0) {
      console.log(`No jobs found for query: ${query}. Stopping process.`);
      return res.json([]);
    }

    console.log(`Found ${jobs.length} jobs. Starting AI summarization...`);
    
    // Enhance jobs with AI summaries
    const enhancedJobs = await Promise.all(jobs.map(async (job, index) => {
      console.log(`Summarizing job ${index + 1}/${jobs.length}: ${job.title}`);
      const summary = await summarizeJob(job.description);
      return { ...job, aiSummary: summary };
    }));

    console.log("All jobs summarized. Sending response.");
    res.json(enhancedJobs);
  } catch (error: any) {
    console.error("Search Route Error:", error.message);
    res.status(500).json({ error: 'Failed to process job search' });
  }
});

export default router;
