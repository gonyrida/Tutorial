# Tutorial Assistance - AI-Powered Developer Resources Hub

A modern developer resource hub with AI-powered assistance. Discover tutorials, documentation, books, and videos across all programming languages and frameworks.

## Features

- 🔍 **Smart Search**: Find resources by title, description, or category
- 🤖 **AI Chatbot**: Get instant help with programming questions
- 📚 **Curated Resources**: Access to books, courses, documentation, and videos
- 🎨 **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- ⚡ **Fast Performance**: Powered by Vite for lightning-fast development

## Quick Setup

### Option 1: Automated Setup
```sh
# Run the setup script
./setup.sh
```

### Option 2: Manual Setup

1. **Install dependencies**
   ```sh
   npm install
   ```

2. **Create environment file**
   ```sh
   cp .env.example .env
   ```

3. **Configure environment variables**
   Edit `.env` file with your API keys:
   ```env
   # Supabase Configuration
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_KEY=your_supabase_anon_key_here
   
   # Gemini API Configuration
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Set up Supabase**
   - Create a new Supabase project
   - Run the migrations in `supabase/migrations/`
   - Copy your project URL and anon key to `.env`

5. **Get Gemini API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Add it to your `.env` file

## Running the Application

### Development Server
```sh
npm run dev
```
The app will be available at `http://localhost:8080`

### Chat Server (for AI functionality)
```sh
npm run server
```
The chat server will run on `http://localhost:3000`

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── ChatbotButton.tsx
│   ├── ChatbotInterface.tsx
│   └── ...
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and AI integration
├── integrations/       # External service integrations
│   └── supabase/       # Supabase client and types
└── main.tsx           # Application entry point
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/6df2eca9-5e76-4662-9938-6463cb8353f9) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
