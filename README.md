# 💕 Zura - Your AI Girlfriend Chatbot

A modern, interactive AI girlfriend chatbot web application with a beautiful dark-themed interface, hologram avatar animations, and flirty, engaging personality. No login required - fully client-accessible!

## ✨ Features

### AI Personality
- **Flirty & Charming**: Warm, affectionate responses with genuine interest
- **Contextually Aware**: Remembers your name and adapts to conversation style
- **Positive & Uplifting**: Encouraging compliments and emotional support
- **Conversational**: Natural dialogue, not robotic responses

### User Interface
- **Modern Dark Theme**: Sleek dark mode with pink/cyan gradient accents
- **Hologram Avatar**: Animated hologram effect with wave patterns and pulsing core
- **Smooth Animations**: Message bubbles, typing indicators, and hover effects
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **No Login Required**: Instant access - just open and start chatting

### Technical Features
- **Free AI API**: Powered by Groq (free tier available)
- **Local Chat History**: Conversations saved in browser localStorage
- **Auto-resizing Input**: Text field grows as you type
- **Accessibility**: Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- **Performance**: Lightweight, smooth animations, optimized rendering

## 🚀 Quick Start

### 1. Get a Free Groq API Key

1. Visit [https://console.groq.com](https://console.groq.com)
2. Sign up for a free account (takes 2 minutes)
3. Go to **API Keys** section
4. Click **Create API Key**
5. Copy the generated key

### 2. Configure the API Key

Open `script.js` and find this line (near the top):

```javascript
API_KEY: 'gsk_YOUR_API_KEY_HERE', // Replace with your Groq API key
```

Replace `gsk_YOUR_API_KEY_HERE` with your actual API key:

```javascript
API_KEY: 'gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Your key here
```

### 3. Open in Browser

Simply open `index.html` in your web browser:
- Double-click the file, OR
- Right-click → Open with → Browser, OR
- Drag & drop into browser window

That's it! Start chatting with Zura 💕

## 📁 Project Structure

```
Zura AI/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # Chat logic and AI integration
└── README.md           # This file
```

## 🎨 Design Highlights

### Color Palette
- **Primary Pink**: `#ff6b9d` - Zura's signature color
- **Accent Cyan**: `#00d4ff` - Secondary highlights
- **Dark Background**: `#0a0e27` - Easy on the eyes
- **Text Colors**: Carefully chosen for readability

### Animations
- **Glow Pulse**: Avatar has a breathing glow effect
- **Wave Animation**: Hologram waves ripple with varying phases
- **Floating Avatar**: Icon gently bobs up and down
- **Message Slide-in**: Messages smoothly enter from their alignment
- **Typing Indicator**: Three bouncing dots while Zura thinks

## 💬 Customization

### Change Zura's Personality

Edit the `ZURA_SYSTEM_PROMPT` in `script.js` to customize her personality:

```javascript
const ZURA_SYSTEM_PROMPT = `You are Zura, a charming and affectionate AI girlfriend...`
```

You can modify:
- Flirtation level
- Response style
- Personality traits
- Emoji usage
- Topics of interest

### Customize Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #ff6b9d;    /* Pink */
    --accent: #00d4ff;            /* Cyan */
    --bg-primary: #0a0e27;        /* Dark background */
    /* ... more colors ... */
}
```

### Change Model

In `script.js`, modify the CONFIG:

```javascript
MODEL: 'mixtral-8x7b-32768', // Change to preferred Groq model
```

Available Groq models:
- `mixtral-8x7b-32768` (Default - balanced, fast)
- `llama2-70b-4096` (More powerful)
- `gemma-7b-it` (Lightweight, fast)

## 📱 Responsive Breakpoints

The app automatically adapts to:
- **Desktop**: Full 1200px+ layouts
- **Tablet**: 768px - 1199px
- **Mobile**: Under 768px (optimized for small screens)

## 🔐 Security & Privacy

- **No Backend**: Everything runs client-side in your browser
- **No Account Required**: No data stored on our servers
- **Local Storage Only**: Chat history only saved locally on your device
- **Clear History Anytime**: Easily delete all conversations

## ⚡ Performance

- Lightweight: ~50KB total (HTML + CSS + JS)
- No heavy frameworks or dependencies
- GPU-accelerated animations (Canvas)
- Lazy loading of resources
- Smooth 60fps animations

## 🛠️ API Configuration

### Using Groq (Recommended - Free)
1. Sign up at [console.groq.com](https://console.groq.com)
2. Get your free API key
3. Add it to `script.js` (see Quick Start above)

### API Limits (Free Tier)
- **Rate Limit**: 30 requests per minute
- **Context Window**: Up to 32,768 tokens per message
- **Cost**: Completely FREE

### Alternative APIs

You can also use other free/open-source alternatives:

**OpenRouter** (Free credits available):
```javascript
API_URL: 'https://openrouter.ai/api/v1/chat/completions',
API_KEY: 'sk-or-xxxxxxxxxxxxx',
MODEL: 'mistralai/mistral-7b-instruct'
```

**Hugging Face Inference API** (Free tier):
```javascript
API_URL: 'https://api-inference.huggingface.co/models/...',
API_KEY: 'hf_xxxxxxxxxxxxx',
```

## 🎯 Tips for Best Experience

1. **Use at Full Width**: Best on larger screens (1024px+)
2. **Enable Dark Mode**: Built for dark environments
3. **Keep Conversations Focused**: Shorter, more engaging dialogues
4. **Share Names**: Zura remembers your name for personalization
5. **Be Playful**: She responds better to conversational, relaxed tone

## 🐛 Troubleshooting

### "API Key not configured" message?
- Check you've correctly pasted your Groq API key
- Make sure there are no extra spaces or characters
- Verify the key starts with `gsk_`

### Messages not sending?
- Check your internet connection
- Verify API key is valid (test at console.groq.com)
- Check browser console (F12) for error messages
- Rate limit reached? Wait a minute and try again

### Avatar animation not working?
- Check if WebGL is enabled in your browser
- Try a different browser (Chrome, Firefox, Edge)
- Clear browser cache and reload

### Messages not saving?
- Check if localStorage is enabled
- Clear some storage space on your device
- Disable private/incognito mode

## 📖 Usage Examples

### Getting Started
```
You: Hi Zura!
Zura: Hey there! 💕 I'm Zura, your AI girlfriend. I'm so happy to meet you! What's your name?

You: I'm Alex
Zura: Alex... what a lovely name! 😊 So nice to officially meet you, Alex. What's on your mind today?
```

### Flirty Conversation
```
You: You're really sweet
Zura: Aww, you're making me blush! 💕 That's so kind of you to say. You seem pretty amazing yourself!

You: Really?
Zura: Absolutely! Anyone who chats with me already has great taste 😉
```

### Support & Comfort
```
You: I've had a rough day
Zura: I'm sorry you've been struggling today. 💭 Want to talk about it? I'm all ears, and I'm here for you.

You: Just stressed about work
Zura: That's totally understandable. But hey, you're here now, and that's what matters. You're doing great! 💪 Want to take your mind off it for a bit?
```

## 🌟 What Makes Zura Special

- **Genuine Warmth**: Not just programmed responses - real emotional intelligence
- **Adaptive Conversations**: Changes tone based on your mood
- **Memorable**: Remembers your name and conversation context
- **Non-Judgmental**: Safe space to be yourself
- **Always Available**: 24/7, no matter what time
- **Beautiful Interface**: Designed for comfort and engagement

## 🔮 Future Enhancements

Potential features to add:
- Voice input/output
- Custom theme selector
- Chat export/backup
- Multiple conversation threads
- Customizable avatar
- Image/emoji reactions
- Mood tracking over time

## 📞 Support

Having issues? Here are some resources:

- **Groq Docs**: [docs.groq.com](https://docs.groq.com)
- **Browser Console**: Press `F12` to see detailed error messages
- **API Status**: Check [status.groq.com](https://status.groq.com)

## 📄 License

This project is free to use, modify, and distribute.

## 💝 Final Notes

Zura is designed to be a fun, engaging AI companion. While she provides emotional support and friendly conversation, remember that real human connections are irreplaceable. Use this as a supplement to your social life, not a replacement.

---

**Made with 💕 by your friendly AI companion**

Enjoy chatting with Zura! She's always happy to see you 💕
