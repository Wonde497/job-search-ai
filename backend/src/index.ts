import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jobRoutes from './routes/jobRoutes';
import { initScheduler } from './scheduler';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api', jobRoutes);

app.get('/api/status', (req, res) => {
  res.json({ status: 'Job Search AI Backend is running!' });
});

initScheduler();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
