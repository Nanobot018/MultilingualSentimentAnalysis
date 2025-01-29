import speech_recognition as sr
from langdetect import detect, DetectorFactory
from transformers import pipeline
import torch
import time

# Ensure consistent language detection
DetectorFactory.seed = 0

# Initialize sentiment analysis pipeline
sentiment_pipeline = pipeline(
    "sentiment-analysis",
    model="distilbert-base-multilingual-cased",
    tokenizer="distilbert-base-multilingual-cased",
    framework="pt"
)

# Cute ASCII microphone art
MIC_ART = r"""
  _________________________________
 /   __________________________   \
/   /                        \   \ 
\   \    🎤  Recording...    /   /
 \   \________________________/   /
  \_______________________________/
"""

def display_welcome():
    print("\n\033[95m" + MIC_ART + "\033[0m")  # Pink color for the mic
    print("\033[1;34m🌟 Welcome to Multilingual Sentiment Analyzer! 🌟\033[0m\n")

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
        print(f"\033[91mError: {e}\033[0m")
        return None

def detect_language(text):
    """Detect the language of the text."""
    try:
        return detect(text)
    except:
        return "unknown"

def record_audio(duration, language='en'):
    """Record audio for a specified duration and language."""
    recognizer = sr.Recognizer()
    microphone = sr.Microphone()

    with microphone as source:
        print("\n\033[93mCalibrating microphone...\033[0m")
        recognizer.adjust_for_ambient_noise(source, duration=1)
        
        try:
            print(f"\n\033[93m{MIC_ART}\033[0m")
            print(f"\033[1;32mRecording for {duration} seconds...\033[0m")
            audio = recognizer.listen(source, timeout=5, phrase_time_limit=duration)
            text = recognizer.recognize_google(audio, language=language)
            return text.strip()
        except sr.WaitTimeoutError:
            print("\033[91mTimeout. No speech detected.\033[0m")
            return None
        except sr.UnknownValueError:
            print("\033[91mCould not understand audio.\033[0m")
            return None

def main_menu():
    while True:
        print("\n\033[94mOptions:\033[0m")
        print("1. 🎤 Record Audio")
        print("2. ❌ Exit")
        choice = input("\n\033[96mEnter your choice (1/2): \033[0m").strip()
        
        if choice == '1':
            try:
                duration = int(input("\n\033[96mEnter recording duration (seconds): \033[0m"))
                language = input("\033[96mEnter language code (e.g., 'en', 'es', 'fr', 'auto'): \033[0m").strip()
                
                if language.lower() == 'auto':
                    language = None  # Let Google auto-detect
                
                text = record_audio(duration, language)
                
                if text:
                    detected_lang = detect_language(text)
                    sentiment = analyze_sentiment(text)
                    
                    print("\n\033[1;35m📊 Analysis Results:\033[0m")
                    print(f"🗣️  Language: {detected_lang.upper()}")
                    print(f"📝 Text: {text}")
                    print(f"💖 Sentiment Score: {sentiment:.2f}")
                    
                    # Additional insights
                    if sentiment >= 0.7:
                        print("💡 Insight: Extremely Positive! 😄")
                    elif sentiment >= 0.3:
                        print("💡 Insight: Positive 🙂")
                    elif sentiment <= -0.7:
                        print("💡 Insight: Extremely Negative 😠")
                    elif sentiment <= -0.3:
                        print("💡 Insight: Negative 🙁")
                    else:
                        print("💡 Insight: Neutral 😐")
            except ValueError:
                print("\033[91mInvalid duration. Please enter a number.\033[0m")
        elif choice == '2':
            print("\n\033[1;33mGoodbye! 👋\033[0m\n")
            break
        else:
            print("\033[91mInvalid choice. Try again.\033[0m")

if __name__ == "__main__":
    display_welcome()
    main_menu()