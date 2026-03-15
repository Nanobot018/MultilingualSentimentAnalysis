# Docker Deployment Guide

This guide covers containerized deployment of the Multilingual Sentiment Analysis application.

## Quick Start

### Prerequisites
- Docker and Docker Compose installed
- At least 4GB RAM available

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd MultilingualSentimentAnalysis
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# For production, use production config
cp .env.production .env
```

### 3. Start Services
```bash
# Start backend and database only
docker-compose up -d

# Or start all services including frontend
docker-compose --profile frontend up -d
```

### 4. Access the Application
- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:3000 (if using frontend profile)
- **API Documentation**: http://localhost:8000/docs

## Services Overview

### Backend (FastAPI)
- **Container**: `sentiment_backend`
- **Port**: 8000
- **Health Check**: `/` endpoint
- **Environment**: Uses MongoDB connection string

### Database (MongoDB)
- **Container**: `sentiment_mongodb`
- **Port**: 27017
- **Credentials**: admin/password123
- **Database**: sentiment_analysis
- **Persistence**: Named volume `mongodb_data`

### Frontend (React) - Optional
- **Container**: `sentiment_frontend`
- **Port**: 3000
- **Proxy**: API calls proxied to backend

## Docker Commands

### Development
```bash
# Build and start all services
docker-compose up --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Restart specific service
docker-compose restart backend
```

### Production
```bash
# Use production environment
docker-compose --env-file .env.production up -d

# Scale services
docker-compose up -d --scale backend=2

# Update without downtime
docker-compose up -d --no-deps backend
```

### Maintenance
```bash
# View resource usage
docker stats

# Clean up unused resources
docker system prune

# Backup MongoDB
docker exec sentiment_mongodb mongodump --out /backup

# View container details
docker-compose ps
```

## Configuration

### Environment Variables
```bash
# .env file
MONGODB_URI=mongodb://admin:password123@mongodb:27017/sentiment_analysis?authSource=admin
DATABASE_NAME=sentiment_analysis
```

### Port Mappings
- **Backend**: `8000:8000`
- **MongoDB**: `27017:27017`
- **Frontend**: `3000:80` (when using frontend profile)

### Volume Mounts
- **MongoDB Data**: `mongodb_data:/data/db`
- **Backend Code**: Mount for development
- **Environment Files**: `.env` mounted into containers

## Health Checks

All services include health checks:

```bash
# Check service health
docker-compose ps

# View health check logs
docker-compose logs backend | grep health
```

## Troubleshooting

### Common Issues

1. **Port Conflicts**
   ```bash
   # Check what's using ports
   netstat -tulpn | grep :8000
   # Change ports in docker-compose.yml
   ```

2. **Permission Issues**
   ```bash
   # Fix Docker permissions
   sudo chown -R $USER:$USER ./
   ```

3. **Memory Issues**
   ```bash
   # Increase Docker memory allocation
   # Check Docker Desktop settings
   ```

4. **Database Connection**
   ```bash
   # Check MongoDB logs
   docker-compose logs mongodb
   
   # Test connection
   docker exec sentiment_backend python -c "from database import db; db.connect()"
   ```

### Debug Mode
```bash
# Run with debug logging
docker-compose up --build --force-recreate

# Enter container for debugging
docker exec -it sentiment_backend bash
```

## Production Considerations

### Security
- Change default MongoDB credentials
- Use environment-specific secrets
- Enable HTTPS with reverse proxy
- Implement rate limiting

### Performance
- Use Redis for caching
- Implement connection pooling
- Monitor resource usage
- Set up log aggregation

### Monitoring
```bash
# Monitor container resources
docker stats --no-stream

# View logs in real-time
docker-compose logs -f backend
```

## Backup and Recovery

### MongoDB Backup
```bash
# Create backup
docker exec sentiment_mongodb mongodump --out /backup

# Restore backup
docker exec sentiment_mongodb mongorestore /backup
```

### Data Persistence
- MongoDB data persists in named volumes
- Restart containers without data loss
- Backup volumes regularly

## Networking

### Service Discovery
- Services communicate via Docker network
- Backend connects to `mongodb:27017`
- Frontend proxies to `backend:8000`

### External Access
- Only expose necessary ports
- Use reverse proxy for production
- Implement firewall rules
