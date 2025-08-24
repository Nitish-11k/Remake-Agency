#!/bin/bash

echo "🚀 Setting up Keva Website Project..."
echo "======================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16 or higher is required. Current version: $(node -v)"
    echo "   Please update Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    
    echo ""
    echo "🎉 Setup complete! You can now:"
    echo "   1. Run 'npm start' to start the development server"
    echo "   2. Open http://localhost:3000 in your browser"
    echo "   3. Start customizing your website!"
    echo ""
    echo "📚 Check README.md for detailed documentation and learning resources."
    echo "🔧 The website includes:"
    echo "   - Responsive design for mobile, tablet, and desktop"
    echo "   - Dark/light theme toggle"
    echo "   - Smooth animations and parallax effects"
    echo "   - All the services you requested"
    echo ""
    echo "Happy coding! 🚀"
else
    echo "❌ Failed to install dependencies. Please check the error messages above."
    exit 1
fi
