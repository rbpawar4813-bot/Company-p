import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  
  // Log the received data (In a real app, you would save this to a database)
  console.log('------------------------------------------------');
  console.log('📨 NEW CONTACT FORM SUBMISSION');
  console.log('------------------------------------------------');
  console.log(`Name:    ${name}`);
  console.log(`Email:   ${email}`);
  console.log(`Subject: ${subject}`);
  console.log(`Message: ${message}`);
  console.log('------------------------------------------------');

  // Simulate a small network delay and return success
  setTimeout(() => {
    res.json({ 
      success: true, 
      message: 'Thank you! Your message has been received by the server.' 
    });
  }, 1000);
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
