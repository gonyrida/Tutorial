#!/bin/bash

# Test Gemini API Key Script
echo "🧪 Testing Gemini API Key..."

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "❌ .env file not found!"
    exit 1
fi

# Extract the Gemini API key
GEMINI_KEY=$(grep "^GEMINI_API_KEY=" .env | cut -d'=' -f2)

if [ -z "$GEMINI_KEY" ]; then
    echo "❌ GEMINI_API_KEY not found in .env file!"
    exit 1
fi

echo "🔑 Found API key: ${GEMINI_KEY:0:10}..."

# Test the API key
echo "🚀 Testing API key with Gemini..."
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{
      "parts": [{"text": "Hello! Please respond with just: API key is working!"}]
    }]
  }' | jq -r '.candidates[0].content.parts[0].text' 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✅ API key is working!"
else
    echo "❌ API key test failed. Please check your key."
fi
