# Browser-Based Local LLM

Run Large Language Models directly in your browser with no server required! This demo uses [Transformers.js](https://huggingface.co/docs/transformers.js) to execute transformer models client-side using WebAssembly.

## Features

- ✅ **Fully Local**: No API keys or external servers needed
- ✅ **Privacy-First**: All processing happens in your browser - your data never leaves your device
- ✅ **Offline Capable**: Works offline after the model is cached
- ✅ **Multiple Models**: Choose from GPT-2, DistilGPT-2, and TinyLlama
- ✅ **Customizable**: Adjust temperature and max length parameters
- ✅ **User-Friendly**: Clean, modern interface with example prompts

## Quick Start

### Option 1: Using a Local Server

1. Navigate to the browser_llm directory:
```bash
cd browser_llm
```

2. Start a simple HTTP server:

**Using Python 3:**
```bash
python -m http.server 8000
```

**Using Node.js (if you have `http-server` installed):**
```bash
npx http-server -p 8000
```

3. Open your browser and go to:
```
http://localhost:8000
```

### Option 2: Using Live Server (VS Code)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## How It Works

This application uses [Transformers.js](https://huggingface.co/docs/transformers.js), which is a JavaScript library that runs transformer models directly in the browser using:

- **ONNX Runtime**: Optimized for running ML models in browsers
- **WebAssembly (WASM)**: High-performance execution
- **WebGPU** (when available): Hardware acceleration for faster inference

### Available Models

1. **GPT-2**: OpenAI's original GPT-2 model (small version, ~500MB)
   - Best for: General text generation
   - Speed: Fast

2. **DistilGPT-2**: Distilled version of GPT-2 (~250MB)
   - Best for: Quick experiments, limited resources
   - Speed: Very Fast

3. **TinyLlama-1.1B-Chat**: Optimized chat model (~550MB)
   - Best for: Conversational AI with better quality
   - Speed: Moderate

### Generation Parameters

- **Max Length**: Controls how long the generated text will be (20-500 tokens)
- **Temperature**: Controls randomness (0.1 = more focused, 2.0 = more creative)

## Browser Requirements

- Modern browser with WebAssembly support (Chrome, Firefox, Edge, Safari)
- Recommended: 4GB+ RAM for smooth performance
- Internet connection required for first model download (models are cached afterward)

## Project Structure

```
browser_llm/
├── index.html      # Main HTML interface
├── styles.css      # Styling and responsive design
├── app.js          # JavaScript application logic
└── README.md       # This file
```

## Technical Details

### Technology Stack

- **Transformers.js v2.17.2**: Core ML library
- **ONNX Runtime Web**: Inference engine
- **Vanilla JavaScript**: No framework dependencies
- **ES6 Modules**: Modern JavaScript modules

### Performance Tips

1. **First Load**: Models are downloaded on first use and cached by the browser
2. **Subsequent Loads**: Much faster as models load from cache
3. **Generation Speed**: Depends on model size and your hardware
4. **Memory**: Keep browser tab active for best performance

## Use Cases

- 🎓 **Education**: Learn about LLMs without cloud services
- 🔒 **Privacy**: Process sensitive data without external APIs
- 🌐 **Offline**: Work without internet (after initial model download)
- 🧪 **Experimentation**: Test prompts and parameters quickly
- 📱 **Accessibility**: No installation or setup required

## Limitations

- **Model Size**: Limited to smaller models due to browser memory constraints
- **Speed**: Slower than server-side inference with GPU
- **Context Length**: Limited to model's maximum context window
- **Browser Support**: Requires modern browsers with WASM support

## Troubleshooting

### Model Not Loading
- Ensure you have a stable internet connection for first download
- Check browser console for errors
- Try refreshing the page
- Clear browser cache and try again

### Slow Performance
- Close other browser tabs
- Use smaller models (DistilGPT-2)
- Reduce max_length parameter
- Check if hardware acceleration is enabled in browser

### Memory Issues
- Close other applications
- Use smaller models
- Reduce generation length
- Restart browser

## Related Resources

- [Transformers.js Documentation](https://huggingface.co/docs/transformers.js)
- [Hugging Face Models](https://huggingface.co/models)
- [Hands-On Large Language Models Book](https://github.com/HandsOnLLM/Hands-On-Large-Language-Models)

## Contributing

This is part of the [Hands-On Large Language Models](https://github.com/HandsOnLLM/Hands-On-Large-Language-Models) repository. Feel free to open issues or submit pull requests!

## License

This project follows the same license as the main repository. See [LICENSE](../LICENSE) for details.

## Acknowledgments

- **Transformers.js Team**: For making browser-based ML accessible
- **Hugging Face**: For model hosting and infrastructure
- **Book Authors**: Jay Alammar and Maarten Grootendorst

---

**Note**: This is a demonstration project for educational purposes. For production use cases requiring high performance or large models, consider server-side solutions.
