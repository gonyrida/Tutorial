#!/bin/bash

# Quick Gemini API Key Update Script
echo "🔧 Gemini API Key Update Tool"

if [ $# -eq 0 ]; then
    echo "Usage: ./update-gemini-key.sh YOUR_GEMINI_API_KEY"
    echo ""
    echo "Example:"
    echo "  ./update-gemini-key.sh AIzaSyC_your_actual_api_key_here"
    echo ""
    echo "To get your API key:"
    echo "  1. Go to https://aistudio.google.com/welcome"
    echo "  2. Sign in with Google"
    echo "  3. Click 'Get API Key'"
    echo "  4. Copy the generated key"
    exit 1
fi

NEW_API_KEY=$1

# Backup current .env
cp .env .env.backup
echo "📋 Backed up current .env to .env.backup"

# Update the API key
sed -i.bak "s/GEMINI_API_KEY=.*/GEMINI_API_KEY=${NEW_API_KEY}/" .env
sed -i.bak "s/VITE_GEMINI_API_KEY=.*/VITE_GEMINI_API_KEY=${NEW_API_KEY}/" .env

echo "✅ Updated GEMINI_API_KEY and VITE_GEMINI_API_KEY in .env"
echo "🔄 Please restart your server: npm run server"
