import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# MongoDB connection
MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/")
DATABASE_NAME = os.getenv("DATABASE_NAME", "sentiment_analysis")

class Database:
    def __init__(self):
        self.client = None
        self.db = None
        self.collection = None
    
    def connect(self):
        """Establish connection to MongoDB"""
        try:
            self.client = MongoClient(MONGODB_URI)
            self.db = self.client[DATABASE_NAME]
            self.collection = self.db["sentiment_logs"]
            # Test the connection
            self.client.admin.command('ping')
            print("Connected to MongoDB successfully")
            return True
        except Exception as e:
            print(f"Failed to connect to MongoDB: {e}")
            return False
    
    def disconnect(self):
        """Close MongoDB connection"""
        if self.client:
            self.client.close()
    
    def insert_sentiment_log(self, transcription: str, language: str, sentiment_score: float):
        """Insert a new sentiment analysis log"""
        try:
            from datetime import datetime, timezone
            
            document = {
                "transcription": transcription,
                "language": language,
                "sentiment_score": sentiment_score,
                "timestamp": datetime.now(timezone.utc).isoformat()
            }
            
            result = self.collection.insert_one(document)
            return str(result.inserted_id)
        except Exception as e:
            print(f"Failed to insert sentiment log: {e}")
            return None
    
    def get_recent_logs(self, limit: int = 20):
        """Get the most recent sentiment analysis logs"""
        try:
            logs = list(
                self.collection.find()
                .sort("timestamp", -1)
                .limit(limit)
            )
            
            # Convert ObjectId to string for JSON serialization
            for log in logs:
                log["_id"] = str(log["_id"])
            
            return logs
        except Exception as e:
            print(f"Failed to retrieve sentiment logs: {e}")
            return []

# Global database instance
db = Database()
