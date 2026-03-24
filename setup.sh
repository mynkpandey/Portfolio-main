#!/bin/bash

# Portfolio Development Setup Script
echo "🚀 Setting up Portfolio with Contact Form..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Node.js version: $(node --version)"
print_status "npm version: $(npm --version)"

# Setup backend
print_status "Setting up backend..."
cd backend

if [ ! -f ".env" ]; then
    print_warning ".env file not found. Creating from .env.example..."
    cp .env.example .env
    print_warning "Please configure your .env file with proper credentials!"
fi

if [ ! -d "node_modules" ]; then
    print_status "Installing backend dependencies..."
    npm install
    if [ $? -eq 0 ]; then
        print_success "Backend dependencies installed successfully!"
    else
        print_error "Failed to install backend dependencies"
        exit 1
    fi
else
    print_success "Backend dependencies already installed"
fi

cd ..

# Setup proxy (optional)
print_status "Setting up development proxy..."
cd src/proxy

if [ ! -d "node_modules" ]; then
    print_status "Installing proxy dependencies..."
    npm install
    if [ $? -eq 0 ]; then
        print_success "Proxy dependencies installed successfully!"
    else
        print_warning "Failed to install proxy dependencies (optional)"
    fi
else
    print_success "Proxy dependencies already installed"
fi

cd ../..

print_success "Setup completed!"
echo ""
print_status "📝 Next steps:"
echo "1. Configure your .env file in the backend directory"
echo "2. Start the backend server: cd backend && npm run dev"
echo "3. Start your React app: npm start (or yarn start)"
echo ""
print_status "📧 Email Setup (Gmail):"
echo "1. Go to Google Account Settings > Security"
echo "2. Enable 2-Step Verification"
echo "3. Generate an App Password for 'Mail'"
echo "4. Use your Gmail address and app password in .env"
echo ""
print_status "🤖 Telegram Setup (Optional):"
echo "1. Message @BotFather on Telegram to create a bot"
echo "2. Get your chat ID from @userinfobot"
echo "3. Add bot token and chat ID to .env"
echo ""
print_status "🌐 API Endpoints:"
echo "- Health check: http://localhost:3001/api/health"
echo "- Contact form: http://localhost:3001/api/contact"
echo ""
print_success "Happy coding! 🎉"
