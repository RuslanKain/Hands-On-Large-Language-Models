import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';

// Configure transformers.js environment
env.allowLocalModels = false;
env.allowRemoteModels = true;

// Global state
let generator = null;
let currentModel = null;

// DOM elements
const modelSelect = document.getElementById('model-select');
const loadModelBtn = document.getElementById('load-model-btn');
const modelStatus = document.getElementById('model-status');
const loadingProgress = document.getElementById('loading-progress');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const chatContainer = document.getElementById('chat-container');
const chatHistory = document.getElementById('chat-history');
const userInput = document.getElementById('user-input');
const generateBtn = document.getElementById('generate-btn');
const clearBtn = document.getElementById('clear-btn');
const maxLengthSlider = document.getElementById('max-length');
const maxLengthValue = document.getElementById('max-length-value');
const temperatureSlider = document.getElementById('temperature');
const temperatureValue = document.getElementById('temperature-value');
const exampleBtns = document.querySelectorAll('.example-btn');

// Update slider values
maxLengthSlider.addEventListener('input', (e) => {
    maxLengthValue.textContent = e.target.value;
});

temperatureSlider.addEventListener('input', (e) => {
    temperatureValue.textContent = e.target.value;
});

// Load model
loadModelBtn.addEventListener('click', async () => {
    const modelId = modelSelect.value;
    await loadModel(modelId);
});

// Generate text
generateBtn.addEventListener('click', async () => {
    const prompt = userInput.value.trim();
    if (!prompt) {
        showStatus('Please enter a prompt', 'error');
        return;
    }
    await generateText(prompt);
});

// Clear chat
clearBtn.addEventListener('click', () => {
    chatHistory.innerHTML = '';
    userInput.value = '';
});

// Handle Enter key (Shift+Enter for new line, Enter to generate)
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        generateBtn.click();
    }
});

// Example buttons
exampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        userInput.value = btn.textContent;
        userInput.focus();
    });
});

// Load model function
async function loadModel(modelId) {
    try {
        loadModelBtn.disabled = true;
        showStatus('Loading model... This may take a minute on first load.', 'loading');
        loadingProgress.style.display = 'block';
        chatContainer.style.display = 'none';

        // Show progress callback
        const progressCallback = (progress) => {
            if (progress.status === 'downloading') {
                const percent = progress.progress || 0;
                progressFill.style.width = `${percent}%`;
                progressText.textContent = `Downloading model: ${Math.round(percent)}%`;
            } else if (progress.status === 'loading') {
                progressText.textContent = 'Loading model into memory...';
                progressFill.style.width = '100%';
            }
        };

        // Load the text generation pipeline
        generator = await pipeline('text-generation', modelId, {
            progress_callback: progressCallback
        });

        currentModel = modelId;
        showStatus(`✅ Model loaded successfully: ${modelId.split('/')[1]}`, 'success');
        loadingProgress.style.display = 'none';
        chatContainer.style.display = 'block';
        loadModelBtn.disabled = false;
        
        // Add welcome message
        addMessage('ai', `Hello! I'm ${modelId.split('/')[1]}. I'm ready to chat with you. What would you like to talk about?`);
    } catch (error) {
        console.error('Error loading model:', error);
        showStatus(`❌ Error loading model: ${error.message}`, 'error');
        loadingProgress.style.display = 'none';
        loadModelBtn.disabled = false;
    }
}

// Generate text function
async function generateText(prompt) {
    if (!generator) {
        showStatus('Please load a model first!', 'error');
        return;
    }

    try {
        generateBtn.disabled = true;
        generateBtn.textContent = 'Generating...';
        
        // Add user message
        addMessage('user', prompt);
        userInput.value = '';

        // Show thinking indicator
        const thinkingId = addMessage('ai', 'Thinking...');

        // Get generation parameters
        const maxLength = parseInt(maxLengthSlider.value);
        const temperature = parseFloat(temperatureSlider.value);

        // Generate text
        const result = await generator(prompt, {
            max_new_tokens: maxLength,
            temperature: temperature,
            do_sample: temperature > 0,
            top_k: 50,
            top_p: 0.95,
        });

        // Remove thinking indicator and add response
        document.getElementById(thinkingId).remove();
        
        // Extract generated text
        let generatedText = result[0].generated_text;
        
        // If the model returns the prompt + generation, extract only the new part
        if (generatedText.startsWith(prompt)) {
            generatedText = generatedText.slice(prompt.length).trim();
        }
        
        // If empty response, provide a fallback
        if (!generatedText) {
            generatedText = "I apologize, but I wasn't able to generate a meaningful response. Please try rephrasing your prompt or adjusting the generation parameters.";
        }

        addMessage('ai', generatedText);

    } catch (error) {
        console.error('Error generating text:', error);
        showStatus(`❌ Error generating text: ${error.message}`, 'error');
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate';
    }
}

// Add message to chat
function addMessage(role, content) {
    const messageDiv = document.createElement('div');
    const messageId = `msg-${Date.now()}`;
    messageDiv.id = messageId;
    messageDiv.className = `message ${role}-message`;
    
    const label = document.createElement('div');
    label.className = 'message-label';
    label.textContent = role === 'user' ? 'You:' : 'AI:';
    
    const text = document.createElement('div');
    text.textContent = content;
    
    messageDiv.appendChild(label);
    messageDiv.appendChild(text);
    chatHistory.appendChild(messageDiv);
    
    // Scroll to bottom
    chatHistory.scrollTop = chatHistory.scrollHeight;
    
    return messageId;
}

// Show status message
function showStatus(message, type) {
    modelStatus.textContent = message;
    modelStatus.className = `status-message ${type}`;
    modelStatus.style.display = 'block';
    
    if (type === 'success') {
        setTimeout(() => {
            modelStatus.style.display = 'none';
        }, 3000);
    }
}

// Initialize
console.log('Browser LLM initialized. Ready to load models!');
showStatus('👆 Select a model and click "Load Model" to begin', 'loading');
