#!/bin/bash

# Tutorial Assistance Setup Script
echo "🚀 Setting up Tutorial Assistance..."

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cat > .env << 'EOF'
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_KEY=your_supabase_anon_key_here

# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here
VITE_GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-1.5-flash-latest

# Admin Configuration
ADMIN_EMAILS=optionlolo22@gmail.com

# Email Service Configuration (Optional - for actual email sending)
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM=no-reply@yourdomain.com

# Server Configuration
PORT=3000
EOF
    echo "✅ .env file created! Please update it with your actual API keys."
else
    echo "✅ .env file already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your Supabase and Gemini API keys"
echo "2. Set up your Supabase project and run the migrations"
echo "3. Run 'npm run dev' to start the development server"
echo "4. Run 'npm run server' to start the chat server"
