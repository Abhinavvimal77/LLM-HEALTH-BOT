const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Proxy endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, model = 'llama3-70b-8192', max_tokens = 1000 } = req.body;

    const response = await axios.post(GROQ_API_URL, {
      model,
      max_tokens,
      messages
    }, {
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Groq API Error:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'API request failed',
      details: error.response?.data || error.message 
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 HealthBot Server running on http://localhost:${PORT}`);
  console.log('💡 Make sure GROQ_API_KEY is set in .env file');
});
