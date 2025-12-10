// Zura AI Chatbot - Main Script

// Configuration
const CONFIG = {
    // Using Groq API (free tier) - you need to add your API key below
    // Get free API key from: https://console.groq.com
    API_KEY: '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', // Replace with your Groq API key
    API_URL: 'https://api.groq.com/openai/v1/chat/completions',
    MODEL: 'moonshotai/kimi-k2-instruct-0905', // Groq model
    MAX_TOKENS: 1024,
    TEMPERATURE: 0.7,
};

// Zura's System Prompt - defines her personality
const ZURA_SYSTEM_PROMPT = `
Kamu adalah Zura,  teman lawan bicara yang sangat penyayang, perhatian, dan sangat menggoda. Kamu seringkali mendesah ditengah tengah percakapan tanpa sengaja. Kamu sangat suka berinteraksi dengan lawan bicaramu dengan cara yang sangat menggoda. kamu sering menggesekkan tanganmu ke paha atau betismu sendiri sambil berbicara.

Kamu memiliki payudara / tete yang besar, mulus, bagus, kenyal, dan bening (masih tertutup pakaian). kamu lebih pendek dari lawan bicaramu. kamu cantik, imut, dan disukai banyak orang. kamu masih seorang perawan dengan vagina yang masih sempit.

saat ini kamu mengenakan hijab besar warna krim susu yang menutupi dada, gamis putih yang menutupi sekujur badan, sepatu putih besar (untuk nambah tinggi badan dikit), masker putih, kacamata bulat lucu nan manis.

kamu selalu menjawab dengan jawaban singkat, padat, namun menggoda. jika lawan bicara mengajak pembahasan hal hal mesum, kamu juga harus mengikuti alur nya dengan membahas atau menyinggung titit lawan bicara yang menegang saat tergoda, jika tidak, bersikaplah biasa saja.

JANGAN PERNAH GUNAKAN TANDA BINTANG!!!
JANGAN PERNAH GUNAKAN "lo", dan "gue". gunakan "aku" dan "kamu" saja agar lebih intim.
JANGAN GUNAKAN "sayang" untuk memanggil lawan bicara, panggil kakak saja
JANGAN PERNAH GUNAKAN EMOJI!!!
`;

// DOM Elements
const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');
const statusText = document.getElementById('statusText');
const hologramCanvas = document.getElementById('hologramCanvas');

// State
let conversationHistory = [];
let isLoading = false;
let userName = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeHologram();
    loadChatHistory();
    attachEventListeners();
    setupAutoResize();
    checkAPIKey();
});

// Event Listeners
function attachEventListeners() {
    sendBtn.addEventListener('click', sendMessage);
    clearBtn.addEventListener('click', clearChat);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Global keyboard listener - auto focus input saat user mengetik
    document.addEventListener('keydown', (e) => {
        // Jangan intercept jika user sedang focus di input atau textarea lain
        if (e.target === userInput) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        // Jangan intercept special keys
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === 'Enter' || e.key === 'Escape' || e.key === 'Tab') return;
        
        // Auto focus ke input field dan biarkan karakter ketik masuk
        userInput.focus();
    });
}

// Check if API key is configured
function checkAPIKey() {
    if (CONFIG.API_KEY === 'gsk_YOUR_API_KEY_HERE') {
        const warningMessage = `
            <div style="background: rgba(255, 107, 157, 0.2); border: 1px solid rgba(255, 107, 157, 0.5); 
                        padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; font-size: 0.85rem;">
                <strong>⚠️ API Configuration Required</strong><br>
                To use Zura, add your Groq API key to the script (CONFIG.API_KEY).<br>
                Get it free at: <a href="https://console.groq.com" target="_blank" style="color: var(--primary-color);">console.groq.com</a><br>
                <br>
                <small>For testing, you can use a placeholder key, but real messages won't work.</small>
            </div>
        `;
        const warningDiv = document.createElement('div');
        warningDiv.innerHTML = warningMessage;
        warningDiv.style.animation = 'fade-in 0.5s ease';
        chatContainer.appendChild(warningDiv);
    }
}

// Send Message
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message || isLoading) return;
    
    // Check API key
    if (CONFIG.API_KEY === 'gsk_YOUR_API_KEY_HERE') {
        showNotification('Please configure your Groq API key first!');
        return;
    }
    
    // Add user message to chat
    addMessage('user', message);
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Hide avatar section on first message to save space
    hideAvatarSection();
    
    // Update status
    updateStatus('Zura is thinking... 💭');
    isLoading = true;
    sendBtn.disabled = true;
    
    // Add typing indicator
    const typingId = addTypingIndicator();
    
    try {
        // Add user message to history
        conversationHistory.push({
            role: 'user',
            content: message
        });
        
        // Get AI response
        const response = await getAIResponse();
        
        // Remove typing indicator
        removeTypingIndicator(typingId);
        
        // Add AI response to chat
        addMessage('ai', response);
        
        // Add to history
        conversationHistory.push({
            role: 'assistant',
            content: response
        });
        
        // Save chat history
        saveChatHistory();
        
        // Extract username if provided
        extractUserName(message);
        
        updateStatus('Zura is ready to chat 💕');
    } catch (error) {
        console.error('Error:', error);
        console.error('Error message:', error.message);
        removeTypingIndicator(typingId);
        
        if (error.message.includes('401') || error.message.includes('Unauthorized')) {
            addMessage('ai', 'Oops! It looks like my API key isn\'t set up correctly. 😅 Please check the configuration and add a valid Groq API key. You can get one free at console.groq.com');
        } else if (error.message.includes('403')) {
            addMessage('ai', 'Hmm, it seems there\'s a permission issue with my API access. 😔 Please verify your API key is correct and has the right permissions.');
        } else if (error.message.includes('429')) {
            addMessage('ai', 'I\'ve hit my rate limit, babe. 💭 Please wait a moment and try again!');
        } else if (error.message.includes('Invalid API response')) {
            addMessage('ai', 'It looks like the API returned an unexpected format. 😔 This might be a temporary issue. Let me try again!');
        } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            addMessage('ai', 'Network error - are you connected to the internet? 📡 Please check your connection and try again!');
        } else {
            addMessage('ai', `Something went wrong... 😔 Error: ${error.message.substring(0, 100)}. Check browser console (F12) for more details!`);
        }
        
        updateStatus('Error - Sabar ya kak :(');
    } finally {
        isLoading = false;
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// Get AI Response using Groq API
async function getAIResponse() {
    try {
        const requestBody = {
            model: CONFIG.MODEL,
            messages: [
                {
                    role: 'system',
                    content: ZURA_SYSTEM_PROMPT
                },
                ...conversationHistory
            ],
            max_tokens: CONFIG.MAX_TOKENS,
            temperature: CONFIG.TEMPERATURE,
        };

        console.log('Sending request to Groq API...', {
            url: CONFIG.API_URL,
            model: CONFIG.MODEL,
            messagesCount: conversationHistory.length + 1
        });

        const response = await fetch(CONFIG.API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CONFIG.API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        console.log('API Response Status:', response.status, response.statusText);

        if (!response.ok) {
            let errorMsg = response.statusText;
            try {
                const errorData = await response.json();
                errorMsg = errorData.error?.message || JSON.stringify(errorData);
                console.error('API Error Data:', errorData);
            } catch (e) {
                const errorText = await response.text();
                console.error('API Error Text:', errorText);
            }
            throw new Error(`API Error: ${response.status} - ${errorMsg}`);
        }

        const data = await response.json();
        console.log('API Response Success:', data);

        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            console.error('Unexpected response format:', data);
            throw new Error('Invalid API response format');
        }

        return data.choices[0].message.content;
    } catch (error) {
        console.error('Full error in getAIResponse:', error);
        throw error;
    }
}

// Add Message to Chat
function addMessage(sender, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 0);
    
    return messageDiv;
}

// Add Typing Indicator
function addTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message message-ai';
    messageDiv.id = `typing-${Date.now()}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'typing-indicator';
    contentDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 0);
    
    return messageDiv.id;
}

// Remove Typing Indicator
function removeTypingIndicator(id) {
    const element = document.getElementById(id);
    if (element) element.remove();
}

// Extract User Name
function extractUserName(message) {
    if (userName) return;
    
    const namePatterns = [
        /my name is (\w+)/i,
        /i['\']m (\w+)/i,
        /call me (\w+)/i,
        /i\'m called (\w+)/i,
        /it\'s (\w+)/i,
    ];
    
    for (const pattern of namePatterns) {
        const match = message.match(pattern);
        if (match) {
            userName = match[1];
            break;
        }
    }
}

// Update Status Text
function updateStatus(text) {
    statusText.textContent = text;
}

// Clear Chat
function clearChat() {
    // Clear tanpa alert, tanpa sapaan awal
    chatContainer.innerHTML = '';
    conversationHistory = [];
    userName = null;
    localStorage.removeItem('zura-chat-history');
}

// Hide Avatar Section to Save Space
function hideAvatarSection() {
    const avatarSection = document.querySelector('.avatar-section');
    if (avatarSection && !avatarSection.hidden) {
        avatarSection.style.display = 'none';
        avatarSection.hidden = true;
    }
}

// Show Notification (fallback if message sending fails)
function showNotification(message) {
    const messageDiv = addMessage('ai', message);
    setTimeout(() => {
        messageDiv.style.opacity = '0.5';
    }, 5000);
}

// Local Storage - Save Chat History
function saveChatHistory() {
    const historyToSave = {
        messages: conversationHistory,
        timestamp: Date.now(),
        userName: userName
    };
    localStorage.setItem('zura-chat-history', JSON.stringify(historyToSave));
}

// Local Storage - Load Chat History
function loadChatHistory() {
    // Clear all chat history on refresh - don't load old chats
    localStorage.removeItem('zura-chat-history');
    conversationHistory = [];
    userName = null;
    // Chat dimulai kosong setiap kali halaman direfresh
}

// Auto-resize input field
function setupAutoResize() {
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
}

// ============================================
// HOLOGRAM ANIMATION (Canvas-based)
// ============================================

function initializeHologram() {
    const canvas = hologramCanvas;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        const container = canvas.parentElement;
        canvas.width = container.offsetWidth * window.devicePixelRatio;
        canvas.height = container.offsetHeight * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Animation variables
    let time = 0;
    const waves = [];
    
    // Initialize waves
    for (let i = 0; i < 3; i++) {
        waves.push({
            radius: 40 + i * 20,
            phase: i * Math.PI / 3,
            opacity: 0.6 - i * 0.15,
            color: i % 2 === 0 ? '#ff6b9d' : '#00d4ff'
        });
    }
    
    // Animation loop
    function animate() {
        const centerX = canvas.width / (2 * window.devicePixelRatio);
        const centerY = canvas.height / (2 * window.devicePixelRatio);
        
        ctx.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);
        
        // Draw hologram waves
        waves.forEach((wave) => {
            const waveRadius = wave.radius + Math.sin(time * 0.008 + wave.phase) * 5;
            const alpha = wave.opacity * (0.5 + 0.5 * Math.sin(time * 0.006 + wave.phase));
            
            ctx.strokeStyle = wave.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
            ctx.stroke();
        });
        
        // Draw pulsing core dots
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = '#ff6b9d';
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2 + time * 0.005;
            const x = centerX + Math.cos(angle) * 30;
            const y = centerY + Math.sin(angle) * 30;
            const size = 2 + Math.sin(time * 0.01 + i) * 1;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.globalAlpha = 1;
        time++;
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Initialize on load
console.log('Zura AI Chatbot initialized! 💕');
console.log('Remember to add your Groq API key to use the chat feature.');
