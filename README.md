# Multilingual Sentiment Analysis 🎤🌍

A full-stack application for real-time multilingual sentiment analysis with audio recording, React frontend, and containerized deployment.

## 🚀 Features

- **🎤 Browser Audio Recording** - Record audio directly in the browser using MediaRecorder API
- **🌍 Multilingual Support** - Analyze sentiment in 100+ languages with automatic detection
- **📊 Real-time Analysis** - Instant sentiment scores with visual indicators
- **🎨 Modern UI** - Clean, responsive React dashboard with Tailwind CSS
- **📋 History Tracking** - MongoDB-powered analysis history
- **🐳 Containerized** - Docker and Docker Compose ready for deployment

## 🏗️ Architecture

- **Backend**: FastAPI with Python for audio processing and sentiment analysis
- **Frontend**: React with TypeScript and Tailwind CSS
- **Database**: MongoDB for persistent storage
- **Deployment**: Docker containers with health checks

## 🚀 Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed

### 1. Clone and Setup
```bash
git clone https://github.com/your-username/multilingual-sentiment-analysis.git
cd MultilingualSentimentAnalysis
cp .env.example .env
```

### 2. Start Services
```bash
# Start backend and database
docker-compose up -d

# Or start everything including frontend
docker-compose --profile frontend up -d
```

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🛠️ Development Setup

### Backend
```bash
# Install Python dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env

# Start MongoDB (required)
docker run -d -p 27017:27017 --name mongodb mongo:7.0

# Run the backend
python sentiment_analyzer.py
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## 📱 Usage

1. **Recording Audio**
   - Click the microphone button in the browser
   - Allow microphone access when prompted
   - Speak clearly and click stop when finished

2. **Viewing Results**
   - See real-time sentiment analysis
   - Sentiment scores range from -1.0 (very negative) to +1.0 (very positive)
   - Visual indicators show sentiment categories

3. **History**
   - View recent analyses in the history table
   - Automatic persistence to MongoDB

## 🔧 API Endpoints

- `POST /api/analyze-audio` - Upload and analyze audio
- `GET /api/history` - Retrieve analysis history
- `GET /` - API information and documentation

## 🐳 Docker Services

### Backend (FastAPI)
- Container: `sentiment_backend`
- Port: 8000
- Health checks enabled

### Database (MongoDB)
- Container: `sentiment_mongodb`
- Port: 27017
- Persistent data volume

### Frontend (React) - Optional
- Container: `sentiment_frontend`
- Port: 3000
- Nginx with API proxy

## 📋 Requirements

### Python Backend
- Python 3.10+
- MongoDB (local or Docker)
- See `requirements.txt` for dependencies

### Frontend
- Node.js 16+
- Modern browser with MediaRecorder API support

## 🔒 Security Notes

- Change default MongoDB credentials in production
- Use environment-specific secrets
- Enable HTTPS in production environments

## � Documentation

- [Docker Deployment Guide](DOCKER_DEPLOYMENT.md) - Complete container deployment instructions
- [Frontend README](client/README.md) - React client documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## � License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Hugging Face Transformers for sentiment analysis models
- Google Speech Recognition for audio transcription
- FastAPI for the backend framework
- React and Tailwind CSS for the frontend