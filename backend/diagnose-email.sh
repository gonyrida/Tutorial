#!/bin/bash

echo "🔍 EMAIL SYSTEM DIAGNOSTICS"
echo "============================"
echo ""

echo "1. 📧 Current Email Configuration:"
echo "   Expected recipient: optionlolo22@gmail.com"
echo "   Resend API Key: re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD"
echo ""

echo "2. 📁 Checking email function file..."
if [ -f "supabase/functions/send-email/index.ts" ]; then
    echo "   ✅ Email function exists"
    echo "   📋 Admin emails in fallback:"
    grep -A 3 "Fallback to known addresses" supabase/functions/send-email/index.ts
else
    echo "   ❌ Email function not found"
fi
echo ""

echo "3. 🔧 Required Supabase Environment Variables:"
echo "   RESEND_API_KEY = re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD"
echo "   ADMIN_EMAILS = optionlolo22@gmail.com"
echo "   RESEND_FROM = no-reply@tutorialassistance.com (optional)"
echo ""

echo "4. 🚀 To set these in Supabase:"
echo "   Option A - Dashboard:"
echo "   • Go to Supabase Dashboard"
echo "   • Settings → Edge Functions → Environment Variables"
echo "   • Add the variables above"
echo ""
echo "   Option B - CLI:"
echo "   supabase secrets set RESEND_API_KEY=re_5FLeXPNd_BZTV5qPxLwSySphMGqni7jkD"
echo "   supabase secrets set ADMIN_EMAILS=optionlolo22@gmail.com"
echo ""

echo "5. 🔄 After setting variables, redeploy:"
echo "   supabase functions deploy send-email"
echo ""

echo "6. 🧪 Test Results Analysis:"
echo "   ✅ If you see: 'Contact message received' → Form is working"
echo "   ✅ If you see: 'Email sent successfully' → Email service is working"
echo "   ❌ If you see: '[Email disabled]' → RESEND_API_KEY not set"
echo "   ❌ If you see: 'Resend error' → API key invalid or other issue"
echo ""

echo "7. 📧 Email Troubleshooting:"
echo "   • Check spam/junk folder in optionlolo22@gmail.com"
echo "   • Verify Resend account is active"
echo "   • Check Resend dashboard for delivery logs"
echo "   • Ensure sender domain is verified (or use Resend test domain)"
echo ""

echo "🎯 QUICK TEST COMMAND:"
echo "Go to http://localhost:8080 → Contact page → Submit test form"
