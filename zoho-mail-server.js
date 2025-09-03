// Zoho Mail API integration example (Node.js)
// Install dependencies: npm install express axios dotenv cors

require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

// Replace with your Zoho API credentials
const CLIENT_ID = process.env.ZOHO_CLIENT_ID;
const CLIENT_SECRET = process.env.ZOHO_CLIENT_SECRET;
const REDIRECT_URI = process.env.ZOHO_REDIRECT_URI;
const REFRESH_TOKEN = process.env.ZOHO_REFRESH_TOKEN; // You get this after OAuth2 setup
const ACCOUNT_ID = process.env.ZOHO_ACCOUNT_ID || '851693438';

// Endpoint to send email via Zoho Mail API
app.post('/send-email', async (req, res) => {
  const { to, subject, content } = req.body;
  try {
    // Get access token using refresh token
    const tokenRes = await axios.post('https://accounts.zoho.com/oauth/v2/token', null, {
      params: {
        refresh_token: REFRESH_TOKEN,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        grant_type: 'refresh_token',
      },
    });
    const accessToken = tokenRes.data.access_token;

    // Send email using Zoho Mail API
    const emailRes = await axios.post(
      `https://mail.zoho.com/api/accounts/${ACCOUNT_ID}/messages`,
      {
        fromAddress: 'rotex@rotexcellent.com',
        toAddress: to,
        subject,
        content,
      },
      {
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    res.json({ success: true, data: emailRes.data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(3001, () => {
  console.log('Zoho Mail API server running on port 3001');
});

// Instructions:
// 1. Set up your .env file with ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REDIRECT_URI, ZOHO_REFRESH_TOKEN, ZOHO_ACCOUNT_ID
// 2. Deploy this code to Render, Vercel, or Heroku
// 3. Add environment variables in the hosting dashboard
// 4. Use the public URL in your frontend contact form
// 5. Send POST requests to /send-email with { to, subject, content }
