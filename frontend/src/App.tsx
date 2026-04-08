import React, { useState } from 'react';
import { Search, Bell, Briefcase, Globe, Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  redirect_url: string;
  aiSummary: string;
  salary_min?: number;
  salary_max?: number;
}

const App = () => {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!search) return;
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3001/api/search`, {
        params: { query: search, location: location }
      });
      setJobs(response.data);
    } catch (error) {
      console.error("Search Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="hero">
        <nav className="nav">
          <div className="logo">
            <Sparkles className="icon-sparkle" />
            <span>JobAI</span>
          </div>
          <button className="btn-secondary">
            <Bell size={20} />
            Set Alert
          </button>
        </nav>

        <div className="hero-content">
          <h1>Find your dream job, <span className="gradient-text">globally.</span></h1>
          <p>AI-powered insights and instant notifications for new opportunities.</p>

          <div className="search-bar">
            <div className="input-group">
              <Search className="input-icon" size={20} />
              <input 
                type="text" 
                placeholder="Job title or keyword" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="input-group">
              <Globe className="input-icon" size={20} />
              <input 
                type="text" 
                placeholder="Location (e.g. Remote, Berlin)" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={handleSearch} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : 'Search Jobs'}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="job-feed">
          <div className="feed-header">
            <h2>{jobs.length > 0 ? `Found ${jobs.length} Jobs` : 'Recent Opportunities'}</h2>
          </div>

          <div className="job-cards">
            {jobs.length === 0 && !loading && (
              <p className="empty-state">No jobs found yet. Start searching to see AI insights.</p>
            )}

            {jobs.map((job) => (
              <div key={job.id} className="job-card fade-in">
                <div className="card-header">
                  <div className="company-logo">
                    <Briefcase size={24} />
                  </div>
                  <div className="job-info">
                    <h3>{job.title}</h3>
                    <p>{job.company} • {job.location}</p>
                  </div>
                  <span className="match-score">AI Enhanced</span>
                </div>
                <div className="ai-summary">
                  <h4><Sparkles size={16} /> AI Summary</h4>
                  <div className="summary-text" style={{ whiteSpace: 'pre-wrap', color: 'var(--text-muted)' }}>
                    {job.aiSummary || "AI is identifying key requirements..."}
                  </div>
                </div>
                <div className="card-footer">
                  <span className="salary">
                    {job.salary_min ? `$${Math.round(job.salary_min / 1000)}k+` : 'Salary Not Disclosed'}
                  </span>
                  <a href={job.redirect_url} target="_blank" rel="noreferrer" className="btn-outline">
                    View Details
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
