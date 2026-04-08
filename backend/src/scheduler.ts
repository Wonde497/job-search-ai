import cron from 'node-cron';
import { fetchJobs } from './services/jobApiService';
import { summarizeJob } from './services/geminiService';
import { sendJobAlert } from './services/emailService';

// Placeholder for user preferences (In a real app, these would come from a database)
const userAlerts = [
  { email: 'user@example.com', query: 'Frontend Developer', location: 'Remote' }
];

export const initScheduler = () => {
  // Runs every day at 9 AM
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily job alert check...');

    for (const alert of userAlerts) {
      const jobs = await fetchJobs(alert.query, alert.location);
      
      if (jobs.length > 0) {
        const topJob = jobs[0]; // Get the newest matching job
        const summary = await summarizeJob(topJob.description);
        await sendJobAlert(alert.email, topJob.title, summary, topJob.redirect_url);
      }
    }
  });
};
