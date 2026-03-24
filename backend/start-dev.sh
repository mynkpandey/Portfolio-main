#!/bin/bash

# Development startup script for portfolio backend
echo "🚀 Starting Portfolio Backend Development Server..."

# Check if we're in the right directory
if [ ! -f "server.js" ]; then
    echo "❌ Error: server.js not found. Please run this script from the backend directory."
    exit 1
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found. Creating from .env.example..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "✅ Created .env file. Please configure your credentials."
    else
        echo "❌ Error: .env.example not found either."
        exit 1
    fi
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Test configuration
echo "🔧 Testing configuration..."
node test-config.js

echo ""
echo "🌐 Starting server on http://localhost:3001"
echo "📡 API endpoints:"
echo "   - Health check: http://localhost:3001/api/health"
echo "   - Contact form: http://localhost:3001/api/contact"
echo ""
echo "Press Ctrl+C to stop the server"
echo "================================"

# Start the server
npm run dev
