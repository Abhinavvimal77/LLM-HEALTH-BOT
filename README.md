# HealthBot - AI Health Assistant

A modern, futuristic AI-powered health diagnostic chatbot using Groq's LLM API.

## 🌟 Features

- **AI Health Diagnostics** - Describes symptoms and get AI analysis
- **Severity Detection** - 🟢 Mild, 🟡 Moderate, 🔴 Serious classification
- **Multi-language Support** - English, Hindi, Marathi
- **Beautiful UI** - Futuristic glassmorphism design
- **Symptom History** - Track all symptoms logged in session
- **Real-time Responses** - Ultra-fast responses from Groq API

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API**: Groq LLM (llama-3.3-70b-versatile)
- **Deployment**: Vercel

## 🚀 Quick Start

### Local Development
```bash
# No build required! Just open index.html
# Or use a local server
python -m http.server 8000
# Visit http://localhost:8000
```

### Environment Setup
```bash
# Create .env file
GROQ_API_KEY=your_api_key_here
```

## 📋 Important Notes

⚠️ **Medical Disclaimer**: HealthBot provides general information only. Always consult a licensed medical professional for proper diagnosis and treatment.

## 🔐 Security

- API key is protected via environment variables on Vercel
- Backend proxy prevents key exposure in browser
- No user data is stored permanently

## 📝 How to Use

1. Describe your symptoms in the input box
2. HealthBot analyzes and responds with insights
3. Severity badge shows recommended action level
4. Continue conversation for more details
5. Use language selector for Hindi/Marathi support

## 🎯 Quick Actions

- 🤕 Headache
- 🌡️ Fever  
- 🤧 Cough
- 😷 Sore Throat

## 📦 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Connect repo to Vercel
3. Add `GROQ_API_KEY` environment variable
4. Deploy!

### Deploy to Netlify
1. Push code to GitHub
2. Connect repo to Netlify
3. Add build environment variable
4. Deploy!

## 📞 Support

For issues, check:
- Browser console (F12) for error logs
- Groq API status at https://status.groq.com
- API key validity at https://console.groq.com/keys

## 📄 License

MIT License - Feel free to use and modify

---

**Made with ❤️ for your health**
