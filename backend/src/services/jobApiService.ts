import Parser from 'rss-parser';
import dotenv from 'dotenv';

dotenv.config();

const parser = new Parser();

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  redirect_url: string;
}

export const fetchJobs = async (query: string, location: string): Promise<Job[]> => {
  try {
    // We target common job aggregators that index Telegram postings in Ethiopia
    const locationPart = location ? ` in ${location}` : "";
    const searchQuery = `site:t.me OR site:ethiojobs.net OR site:geezjobs.com OR site:hahujobs.com  ${query}${locationPart}`;
    
    console.log(`Searching for: ${searchQuery} via Google News RSS...`);

    const feedUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(searchQuery)}&hl=en-US&gl=US&ceid=US:en`;
    const feed = await parser.parseURL(feedUrl);

    if (feed.items && feed.items.length > 0) {
      console.log(`Success! Found ${feed.items.length} potential job-related entries.`);
      
      return feed.items.slice(0, 10).map((item: any, index: number) => {
        return {
          id: `rss-${index}`,
          title: item.title || "Job Opportunity",
          company: "Telegram/Job Portal",
          location: location || "Ethiopia",
          description: item.contentSnippet || "Please visit the application link for full details.",
          redirect_url: item.link
        };
      });
    }

    return [];
  } catch (error: any) {
    console.error("RSS Search Error:", error.message);
    return [];
  }
};
