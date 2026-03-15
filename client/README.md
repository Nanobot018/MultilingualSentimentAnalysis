# Sentiment Analysis Client

A modern React dashboard for multilingual sentiment analysis with real-time audio recording.

## Features

- 🎤 **Browser Audio Recording** - Record audio directly in the browser using MediaRecorder API
- 🌍 **Multilingual Support** - Analyze sentiment in multiple languages
- 📊 **Real-time Analysis** - Get instant sentiment scores with visual indicators
- 📋 **History Tracking** - View and manage analysis history
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Python backend server running on port 8000
- MongoDB database (optional, for history feature)

### Installation

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Usage

1. **Recording Audio**
   - Click the microphone button to start recording
   - Allow microphone access when prompted
   - Speak clearly and click the button again to stop

2. **Viewing Results**
   - Analysis results appear in real-time
   - Sentiment scores range from -1.0 (very negative) to +1.0 (very positive)
   - Visual indicators show sentiment category

3. **History**
   - Recent analyses are automatically saved
   - View up to 20 most recent recordings
   - Filter and sort through analysis history

## API Integration

The client communicates with the Python FastAPI backend:

- `POST /api/analyze-audio` - Upload and analyze audio
- `GET /api/history` - Retrieve analysis history

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls

## Configuration

The Vite config includes a proxy to redirect API calls to the backend:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true
    }
  }
}
```

## Browser Compatibility

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+

Requires microphone permissions and MediaRecorder API support.

## Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```
