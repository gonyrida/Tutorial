#!/bin/bash

# Setup Environment Variables for Tutorial Assistance
echo "🔧 Setting up environment variables..."

# Create .env file
cat > .env << 'EOF'
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Email Configuration (Optional)
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM=no-reply@tutorialassistance.com
ADMIN_EMAILS=admin@example.com

# Server Configuration
PORT=3000
CORS_ORIGIN=http://localhost:8080
EOF

echo "✅ Created .env file"
echo ""
echo "📝 Please edit the .env file and add your actual values:"
echo "   - VITE_SUPABASE_URL: Your Supabase project URL"
echo "   - VITE_SUPABASE_ANON_KEY: Your Supabase anon key"
echo "   - GEMINI_API_KEY: Your Gemini API key"
echo ""
echo "🔗 Get your Supabase credentials from: https://supabase.com/dashboard"
echo "🔗 Get your Gemini API key from: https://makersuite.google.com/app/apikey"
echo ""
echo "🚀 After setting up the .env file, run:"
echo "   npm run install:all"
echo "   npm run dev:frontend  # in one terminal"
echo "   npm run dev:backend   # in another terminal"
