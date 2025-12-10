# 🔑 Zura AI - API Setup Guide

Complete guide to setting up free AI APIs for Zura chatbot.

## 🚀 Recommended: Groq (Best Free Option)

### Why Groq?
- ✅ **Completely Free**: No credit card required
- ✅ **Fast**: Mixtral model is incredibly fast
- ✅ **High Rate Limit**: 30 requests/minute (plenty for chatting)
- ✅ **Easy Setup**: Takes 2 minutes

### Setup Steps

1. **Create Account**
   - Go to [console.groq.com](https://console.groq.com)
   - Click "Sign Up"
   - Use email or GitHub to register

2. **Get API Key**
   - Go to API Keys section
   - Click "Create API Key"
   - Copy the key (starts with `gsk_`)

3. **Add to Zura**
   - Open `script.js`
   - Find: `API_KEY: 'gsk_YOUR_API_KEY_HERE'`
   - Replace with your key

4. **Test It**
   - Open `index.html` in browser
   - Start chatting!

### Groq Models Available

| Model | Speed | Quality | Best For |
|-------|-------|---------|----------|
| `mixtral-8x7b-32768` | ⚡ Fast | ⭐⭐⭐⭐ | **Recommended** - Great balance |
| `llama2-70b-4096` | Slower | ⭐⭐⭐⭐⭐ | Most powerful, slower responses |
| `gemma-7b-it` | ⚡⚡ Very Fast | ⭐⭐⭐ | Quick responses, lighter model |

Change model in `script.js`:
```javascript
MODEL: 'mixtral-8x7b-32768', // Change this line
```

---

## 🔄 Alternative #1: OpenRouter (Free Credits)

Good alternative with free trial credits.

### Setup

1. **Sign Up**
   - Go to [openrouter.ai](https://openrouter.ai)
   - Create free account
   - Get $5 free credits

2. **Get API Key**
   - Dashboard → Keys
   - Create new key

3. **Update script.js**

Replace the CONFIG section with:
```javascript
const CONFIG = {
    API_KEY: 'sk-or-YOUR_KEY_HERE',
    API_URL: 'https://openrouter.ai/api/v1/chat/completions',
    MODEL: 'mistralai/mistral-7b-instruct',
    MAX_TOKENS: 1024,
    TEMPERATURE: 0.7,
};
```

### Recommended Models
- `mistralai/mistral-7b-instruct` - Fast, free
- `meta-llama/llama-2-70b-chat` - Powerful
- `teknium/openhermes-2.5-mistral-7b` - Great for roleplay

---

## 🤗 Alternative #2: Hugging Face (Free)

Free inference API powered by community models.

### Setup

1. **Sign Up**
   - Go to [huggingface.co](https://huggingface.co)
   - Create free account

2. **Get API Token**
   - Settings → Access Tokens
   - Create read token

3. **Update script.js**

```javascript
const CONFIG = {
    API_KEY: 'hf_YOUR_TOKEN_HERE',
    API_URL: 'https://api-inference.huggingface.co/models/meta-llama/Llama-2-7b-chat-hf',
    MODEL: 'meta-llama/Llama-2-7b-chat-hf',
    MAX_TOKENS: 1024,
    TEMPERATURE: 0.7,
};
```

Also update the `getAIResponse()` function:
```javascript
async function getAIResponse() {
    const response = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${CONFIG.API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            inputs: conversationHistory.map(m => m.content).join('\n'),
            parameters: {
                max_length: CONFIG.MAX_TOKENS,
                temperature: CONFIG.TEMPERATURE,
            }
        })
    });
    // ... rest of function
}
```

### Recommended Models
- `meta-llama/Llama-2-7b-chat-hf` - Good quality
- `mistralai/Mistral-7B-Instruct-v0.1` - Fast and capable
- `HuggingFaceH4/zephyr-7b-beta` - Conversation optimized

---

## 🏠 Alternative #3: Ollama (Self-Hosted - No API Key!)

Run models locally on your own computer - completely free!

### Setup

1. **Install Ollama**
   - Download from [ollama.ai](https://ollama.ai)
   - Install and launch

2. **Download a Model**
   ```bash
   ollama pull mistral
   # or
   ollama pull llama2
   ```

3. **Start Server**
   ```bash
   ollama serve
   ```
   (Usually runs on `localhost:11434`)

4. **Update script.js**

```javascript
const CONFIG = {
    API_KEY: 'not-needed',
    API_URL: 'http://localhost:11434/api/chat',
    MODEL: 'mistral',
    MAX_TOKENS: 1024,
    TEMPERATURE: 0.7,
};
```

Update `getAIResponse()`:
```javascript
async function getAIResponse() {
    const response = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: CONFIG.MODEL,
            messages: [
                {
                    role: 'system',
                    content: ZURA_SYSTEM_PROMPT
                },
                ...conversationHistory
            ],
            stream: false
        })
    });
    
    const data = await response.json();
    return data.message.content;
}
```

### Advantages
- ✅ No API key needed
- ✅ Completely offline (privacy!)
- ✅ No rate limits
- ✅ No costs

### Requirements
- 8GB+ RAM
- Internet (for model download only)
- Takes ~10 seconds for first response

### Recommended Models
- `mistral` - Fast, capable (~4GB)
- `llama2` - Very capable (~4GB)
- `neural-chat` - Optimized for chat (~4GB)

---

## 🔍 Comparison Table

| Service | Cost | Speed | Quality | Setup Time | Best For |
|---------|------|-------|---------|------------|----------|
| **Groq** | Free | ⚡⚡⚡ Fast | ⭐⭐⭐⭐ | 2 min | **Recommended** |
| OpenRouter | Free (credits) | ⚡⚡ Medium | ⭐⭐⭐⭐⭐ | 5 min | Variety of models |
| Hugging Face | Free | ⚡ Slower | ⭐⭐⭐ | 5 min | Budget-friendly |
| Ollama | Free | ⚡⚡ Medium | ⭐⭐⭐ | 10 min | Privacy, offline |

---

## 🆘 Troubleshooting

### "Invalid API Key" Error
- Double-check your API key spelling
- Make sure there are no extra spaces
- Regenerate key if old

### "CORS Error" in Console
- Some APIs don't support browser requests
- You may need a backend proxy
- Groq is designed for browser use (no CORS issues)

### "Rate Limited" Message
- You've hit API request limits
- Wait a minute and try again
- Consider upgrading plan or switching APIs

### "Model Not Found" Error
- Wrong model name for your API
- Check API documentation for available models
- Use models from the recommended lists above

---

## 💡 Pro Tips

### Get Better Responses
1. Use faster models for snappier feel
2. Increase `TEMPERATURE` (0.7-0.9) for more creative responses
3. Use system prompt to define personality better
4. Keep conversation context shorter for faster responses

### Monitor Usage
- Check API dashboard for usage stats
- Most free tiers show remaining quota
- Set up alerts for unexpected charges (paid tiers)

### Fallback Strategy
1. Try Groq first (recommended)
2. If Groq doesn't work, use Ollama locally
3. Have OpenRouter as backup

---

## 🌐 API Pricing Overview

All options here are **FREE or nearly free**:

- **Groq**: $0 (no credit card needed)
- **OpenRouter**: $5 free credits (limited, but free to start)
- **Hugging Face**: $0 (community free tier)
- **Ollama**: $0 (fully local, no internet for inference)

---

## 📚 Additional Resources

- **Groq Documentation**: [docs.groq.com](https://docs.groq.com)
- **OpenRouter Models**: [openrouter.ai/models](https://openrouter.ai/models)
- **Hugging Face Models**: [huggingface.co/models](https://huggingface.co/models)
- **Ollama Models**: [ollama.ai/library](https://ollama.ai/library)

---

## ✅ Quick Checklist

- [ ] Chose an API service
- [ ] Created account and got API key
- [ ] Added key to `script.js`
- [ ] Opened `index.html` in browser
- [ ] Tested sending a message
- [ ] Got a response from Zura
- [ ] Started chatting! 💕

---

**Need help? Check the main README.md file for more information!**
