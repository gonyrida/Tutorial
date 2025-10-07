# Tutorial Assistance - Setup Guide

## 🚀 Quick Start

Your Tutorial Assistance project is now ready to run! Here's what you need to do:

### 1. Environment Setup

Create a `.env` file in the project root with the following content:

```env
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
```

### 2. Get Your API Keys

#### Supabase Setup:
1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your project dashboard, go to Settings > API
3. Copy your Project URL and anon/public key
4. Replace the placeholder values in your `.env` file

#### Gemini API Setup:
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file

#### Admin Email Configuration:
The `ADMIN_EMAILS` environment variable configures which email addresses receive contact form notifications. 
- Multiple emails can be separated by commas
- Default includes: `optionlolo22@gmail.com`
- These emails will receive notifications when users submit contact form messages

#### Email Service Setup (Required for actual email sending):
1. **Sign up at [Resend.com](https://resend.com)** (free tier available)
2. **Get your API key** from the dashboard
3. **Add domain verification** (or use their test domain initially)
4. **Add to `.env` file:**
   ```
   RESEND_API_KEY=re_your_actual_api_key_here
   RESEND_FROM=no-reply@yourdomain.com
   ```
5. **Deploy to Supabase** with these environment variables

**Note:** Without email service setup, contact messages are saved to database but emails are only logged to console.

### 3. Database Setup

Run the Supabase migrations to create the resources table:

1. Install Supabase CLI: `npm install -g supabase`
2. Link your project: `supabase link --project-ref YOUR_PROJECT_REF`
3. Run migrations: `supabase db push`

Or manually run the SQL from `supabase/migrations/` in your Supabase SQL editor.

### 4. Start the Application

```bash
# Terminal 1: Start the frontend
npm run dev

# Terminal 2: Start the chat server
npm run server
```

### 5. Access Your Application

- Frontend: http://localhost:8080
- Chat Server: http://localhost:3000

## 🎯 What's Working

✅ **Frontend**: React app with modern UI  
✅ **Database**: Supabase integration with sample data  
✅ **AI Chat**: Gemini-powered chatbot  
✅ **Search**: Filter resources by type and category  
✅ **Responsive Design**: Works on all devices  

## 🔧 Troubleshooting

### Common Issues:

1. **"Supabase URL is missing"**: Check your `.env` file has correct Supabase credentials
2. **"AI service not configured"**: Verify your Gemini API key is set
3. **Database errors**: Ensure Supabase migrations are run
4. **Port conflicts**: Change PORT in `.env` if 3000 is occupied

### Need Help?

- Check the console for error messages
- Verify all environment variables are set
- Ensure both servers are running
- Check Supabase project is active

## 🎉 You're All Set!

Your Tutorial Assistance app is now ready to help developers find resources and get AI-powered help!
