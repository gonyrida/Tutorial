#!/bin/bash

echo "🔧 Configuring Email Service for Tutorial Assistance..."

# Check if .env exists, create if not
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file with email configuration..."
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

# Email Service Configuration
RESEND_API_KEY=re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD
RESEND_FROM=no-reply@tutorialassistance.com

# Server Configuration
PORT=3000
EOF
    echo "✅ .env file created with Resend API key!"
else
    echo "📝 .env file exists. Adding email configuration..."
    
    # Add email config if not present
    if ! grep -q "RESEND_API_KEY" .env; then
        echo "" >> .env
        echo "# Email Service Configuration" >> .env
        echo "RESEND_API_KEY=re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD" >> .env
        echo "RESEND_FROM=no-reply@tutorialassistance.com" >> .env
        echo "✅ Email configuration added to .env!"
    else
        echo "✅ Email configuration already exists in .env"
    fi
    
    # Add admin emails if not present
    if ! grep -q "ADMIN_EMAILS" .env; then
        echo "ADMIN_EMAILS=optionlolo22@gmail.com" >> .env
        echo "✅ Admin emails added to .env!"
    else
        echo "✅ Admin emails already configured in .env"
    fi
fi

echo ""
echo "🚀 Next Steps:"
echo "1. Update your other API keys in .env file (Supabase, Gemini)"
echo "2. Set environment variables in Supabase Dashboard:"
echo "   - Go to: Settings → Edge Functions → Environment Variables"
echo "   - Add: RESEND_API_KEY = re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD"
echo "   - Add: RESEND_FROM = no-reply@tutorialassistance.com"
echo "   - Add: ADMIN_EMAILS = optionlolo22@gmail.com"
echo ""
echo "3. OR use Supabase CLI:"
echo "   supabase secrets set RESEND_API_KEY=re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD"
echo "   supabase secrets set RESEND_FROM=no-reply@tutorialassistance.com"
echo "   supabase secrets set ADMIN_EMAILS=optionlolo22@gmail.com"
echo ""
echo "4. Redeploy your edge functions"
echo ""
echo "📧 After setup, optionlolo22@gmail.com will receive contact form emails!"
