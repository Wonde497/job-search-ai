import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendJobAlert = async (email: string, jobTitle: string, summary: string, link: string) => {
  const mailOptions = {
    from: '"JobAI Alerts" <alerts@jobsearch-ai.com>',
    to: email,
    subject: `New Job Opportunity: ${jobTitle}`,
    html: `
      <h2>We found a new job for you!</h2>
      <p><strong>Job Title:</strong> ${jobTitle}</p>
      <h3>AI Insights:</h3>
      <p>${summary}</p>
      <br/>
      <a href="${link}" style="background-color: #6366f1; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Application</a>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Job alert sent to ${email}`);
  } catch (error) {
    console.error("Email Error:", error);
  }
};
