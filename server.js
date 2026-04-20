require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows your React app to talk to this server
app.use(express.json()); // Parses incoming JSON data

// Configure your email transport
const transporter = nodemailer.createTransport({
  service: 'gmail', // or 'hostinger', 'outlook', etc.
  auth: {
    user: process.env.EMAIL_USER, // Your email address
    pass: process.env.EMAIL_APP_PASSWORD // Your App Password
  }
});

// The endpoint your React app will call
app.post('/api/contact', async (req, res) => {
  // 1. Extract ALL the fields sent from the frontend
  const { name, email, phone, services, timeline, details } = req.body;

  // 2. Add ALL the fields to the email body
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Sending it to yourself
    subject: `IMPERIAL INTAKE: New Project from ${name}`,
    text: `
      NEW PROJECT REQUEST
      -------------------
      Name: ${name}
      Email: ${email}
      Phone: ${phone}
      
      Project Details:
      -------------------
      Services Needed: ${services ? services.join(', ') : 'None selected'}
      Timeline: ${timeline}
      
      Additional Information:
      -------------------
      ${details}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`[SUCCESS] Email routed for ${name}`);
    res.status(200).json({ message: 'Transmission successful' });
  } catch (error) {
    console.error('[ERROR] Routing failed:', error);
    res.status(500).json({ message: 'Transmission failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Imperial Server running on port ${PORT}`));