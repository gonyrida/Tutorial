# 🔧 GEMINI API KEY SETUP INSTRUCTIONS

## Current Issue
Your current GEMINI_API_KEY is actually a Supabase JWT token, not a Gemini API key.

## How to Fix

### Step 1: Get Your Gemini API Key
1. Go to: https://aistudio.google.com/welcome
2. Sign in with your Google account
3. Click "Get API Key"
4. Copy the generated API key (it should look like: AIzaSy...)

### Step 2: Update Your .env File
Replace this line in your .env file:
```
GEMINI_API_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

With your actual Gemini API key:
```
GEMINI_API_KEY=AIzaSy_your_actual_gemini_api_key_here
```

### Step 3: Restart the Server
After updating the .env file:
```bash
# Stop the current server (Ctrl+C)
# Then restart it:
npm run server
```

## Test the Chatbot
Once you've updated the API key, test it by:
1. Opening http://localhost:8080
2. Clicking the chat button (bottom right)
3. Sending a message like "Hello"

The chatbot should now respond properly!
