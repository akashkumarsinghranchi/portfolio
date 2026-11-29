# WebLLM Chatbot Demo

This is a standalone chatbot demo using WebLLM that runs entirely in the browser - no API keys needed!

## How to Use

1. **Option 1: Direct Access**
   - Open `index.html` in a modern browser (Chrome/Edge recommended for WebGPU support)
   - Or serve it via your Next.js dev server: `http://localhost:3000/webllm-chatbot/index.html`

2. **Option 2: Serve Locally**
   ```bash
   # Install a simple HTTP server
   npx serve public/webllm-chatbot
   
   # Or use Python
   python -m http.server 8000
   # Then open http://localhost:8000/index.html
   ```

## Features

- ✅ **100% Free** - No API keys or costs
- ✅ **Runs in Browser** - Model downloads and runs locally
- ✅ **Privacy-Focused** - All processing happens on your device
- ✅ **Streaming Responses** - Real-time token streaming

## Model Options

The default model is `Qwen2.5-1.5B-Instruct-q4f16_1-MLC` (small, fast).

To use a larger model, change `MODEL_NAME` in `index.html`:
- `"Llama-3.2-3B-Instruct-q4f16_1-MLC"` (larger, better quality, slower first load)
- `"Qwen2.5-7B-Instruct-q4f16_1-MLC"` (even larger)

## First Load

The first time you load the page, the model will download (usually 1-2GB). This only happens once - it's cached in your browser.

## Integration with Portfolio

To integrate this into your existing Next.js chatbot:

1. Create a React component wrapper around the WebLLM engine
2. Use it as an alternative to the current keyword-based system
3. Can be toggled via a setting in the chatbot UI

## Browser Requirements

- Chrome/Edge (recommended - WebGPU support)
- Firefox/Safari (may work but slower)
- WebGPU support required for best performance

