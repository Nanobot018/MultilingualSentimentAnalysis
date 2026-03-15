import speech_recognition as sr
from langdetect import detect, DetectorFactory
from transformers import pipeline
import torch
import io
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
import uvicorn
from database import db

# Ensure consistent language detection
DetectorFactory.seed = 0

# Initialize sentiment analysis pipeline
sentiment_pipeline = pipeline(
    "sentiment-analysis",
    model="cardiffnlp/twitter-roberta-base-sentiment-latest",
    tokenizer="cardiffnlp/twitter-roberta-base-sentiment-latest",
    framework="pt"
)

# Initialize FastAPI app
app = FastAPI(title="Multilingual Sentiment Analysis API", version="1.0.0")

@app.on_event("startup")
async def startup_event():
    """Initialize database connection on startup."""
    db.connect()

@app.on_event("shutdown")
async def shutdown_event():
    """Close database connection on shutdown."""
    db.disconnect()

def map_sentiment(output):
    """Convert sentiment label to a score between -1.0 and 1.0."""
    label = output['label']
    score = output['score']
    return score if label == "POSITIVE" else -score

def analyze_sentiment(text):
    """Analyze text and return sentiment score."""
    try:
        result = sentiment_pipeline(text)[0]
        return map_sentiment(result)
    except Exception as e:
        return None

def detect_language(text):
    """Detect the language of the text."""
    try:
        return detect(text)
    except:
        return "unknown"

def transcribe_audio(audio_file: UploadFile, language: str = None):
    """Transcribe audio from uploaded file."""
    recognizer = sr.Recognizer()
    
    try:
        # Read audio file content
        audio_content = audio_file.file.read()
        
        # Create AudioFile object from the file content
        audio_data = sr.AudioFile(io.BytesIO(audio_content))
        
        with audio_data as source:
            audio = recognizer.record(source)
            
        # Recognize speech with optional language parameter
        if language and language.lower() != 'auto':
            text = recognizer.recognize_google(audio, language=language)
        else:
            text = recognizer.recognize_google(audio)
            
        return text.strip()
    except sr.UnknownValueError:
        return None
    except Exception as e:
        return None

@app.post("/api/analyze-audio")
async def analyze_audio_endpoint(audio_file: UploadFile = File(...), language: str = None):
    """
    Analyze sentiment from uploaded audio file.
    
    Args:
        audio_file: Audio file to analyze (supports .wav, .webm, .mp3, etc.)
        language: Optional language code (e.g., 'en', 'es', 'fr'). Use 'auto' for auto-detection.
    
    Returns:
        JSON response with transcription, language, and sentiment_score
    """
    # Transcribe audio
    transcription = transcribe_audio(audio_file, language)
    
    if not transcription:
        return JSONResponse(
            status_code=400,
            content={"error": "Could not transcribe audio. Please ensure the file contains clear speech."}
        )
    
    # Detect language
    detected_language = detect_language(transcription)
    
    # Analyze sentiment
    sentiment_score = analyze_sentiment(transcription)
    
    if sentiment_score is None:
        return JSONResponse(
            status_code=500,
            content={"error": "Could not analyze sentiment."}
        )
    
    # Save to database
    log_id = db.insert_sentiment_log(transcription, detected_language, sentiment_score)
    
    return {
        "transcription": transcription,
        "language": detected_language,
        "sentiment_score": sentiment_score,
        "log_id": log_id
    }

@app.get("/")
async def root():
    """Root endpoint with API information."""
    return {
        "message": "Multilingual Sentiment Analysis API",
        "version": "1.0.0",
        "endpoints": {
            "/api/analyze-audio": "POST - Analyze sentiment from uploaded audio file",
            "/api/history": "GET - Get recent sentiment analysis logs"
        }
    }

@app.get("/api/history")
async def get_history():
    """Get the last 20 sentiment analysis logs."""
    try:
        logs = db.get_recent_logs(limit=20)
        return {
            "logs": logs,
            "count": len(logs)
        }
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": f"Failed to retrieve history: {str(e)}"}
        )

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)