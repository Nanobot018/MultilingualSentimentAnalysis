// MongoDB initialization script
db = db.getSiblingDB('sentiment_analysis');

// Create a user for the application
db.createUser({
  user: 'app_user',
  pwd: 'app_password',
  roles: [
    {
      role: 'readWrite',
      db: 'sentiment_analysis'
    }
  ]
});

// Create the sentiment_logs collection with indexes
db.createCollection('sentiment_logs');

// Create indexes for better performance
db.sentiment_logs.createIndex({ "timestamp": -1 });
db.sentiment_logs.createIndex({ "language": 1 });
db.sentiment_logs.createIndex({ "sentiment_score": 1 });

print('Database initialized successfully');
