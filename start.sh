#!/bin/bash

# Crown Eclipse Character Creator - Simple Startup Script
echo "🚀 Starting Crown Eclipse Character Creator..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found, copying from .env.example"
    cp .env.example .env
    echo "📝 Please edit .env with your configuration"
fi

# Start the services
echo "🐳 Starting services with Docker Compose..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 10

# Check service health
echo "🏥 Checking service health..."
docker-compose ps

# Show URLs
echo ""
echo "✅ Services are starting up!"
echo "🌐 Frontend: http://localhost:3000"  
echo "⚡ Backend API: http://localhost:3001"
echo "🗄️  Database: PostgreSQL on port 5432"
echo ""
echo "📊 API Health Check:"
curl -s http://localhost:3001/health | jq . || echo "API not ready yet, please wait..."
echo ""
echo "🎮 Ready to create Crown Eclipse characters!"
echo ""
echo "To stop: docker-compose down"
echo "To view logs: docker-compose logs -f"