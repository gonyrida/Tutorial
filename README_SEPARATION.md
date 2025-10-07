# Project Separation Guide

This project has been separated into frontend and backend directories for better organization and independent deployment.

## Project Structure

```
tutorialassistance/
├── frontend/          # React/Vite frontend application
│   ├── src/           # React components, pages, hooks
│   ├── public/         # Static assets
│   ├── package.json    # Frontend dependencies
│   └── vite.config.ts  # Vite configuration
├── backend/           # Express.js backend server
│   ├── supabase/      # Supabase functions and migrations
│   ├── test_*.js      # Backend test files
│   └── package.json   # Backend dependencies
└── package.json       # Root package.json with workspaces
```

## Quick Setup

1. **Setup Environment Variables:**
   ```bash
   ./setup-env.sh
   ```
   Then edit the `.env` file with your actual credentials.

2. **Install Dependencies:**
   ```bash
   npm run install:all
   ```

3. **Run the Application:**
   ```bash
   # Terminal 1 - Frontend
   npm run dev:frontend
   
   # Terminal 2 - Backend  
   npm run dev:backend
   ```

## Running the Application

### Option 1: Using Root Package.json (Recommended)

```bash
# Install all dependencies
npm run install:all

# Run frontend (port 8080)
npm run dev:frontend

# Run backend (port 3000) - in a separate terminal
npm run dev:backend
```

### Option 2: Running Each Part Independently

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### Backend
```bash
cd backend
npm install
npm run server
```

## Available Scripts

### Root Level
- `npm run dev` - Run frontend development server
- `npm run dev:frontend` - Run frontend development server
- `npm run dev:backend` - Run backend server
- `npm run server` - Run backend server
- `npm run build` - Build frontend for production
- `npm run install:all` - Install dependencies for all workspaces
- `npm run test` - Run backend tests
- `npm run lint` - Lint frontend code

### Frontend Only
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code

### Backend Only
- `npm run server` - Start Express server
- `npm run dev` - Start Express server (alias)
- `npm run test` - Test chat functionality
- `npm run test:contact` - Test contact form
- `npm run test:frontend` - Test frontend integration

## Environment Variables

Create a `.env` file in the root directory with:

```env
# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Supabase Configuration
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# Email Configuration (Optional)
RESEND_API_KEY=your_resend_api_key
RESEND_FROM=no-reply@tutorialassistance.com
ADMIN_EMAILS=admin@example.com

# Server Configuration
PORT=3000
CORS_ORIGIN=http://localhost:8080
```

## Development Workflow

1. **Start Backend**: `npm run dev:backend` (runs on port 3000)
2. **Start Frontend**: `npm run dev:frontend` (runs on port 8080)
3. **Access Application**: Open http://localhost:8080 in your browser

## Deployment

### Frontend Deployment
- Build: `npm run build:frontend`
- Deploy the `frontend/dist` folder to your hosting service

### Backend Deployment
- The backend can be deployed as a Node.js application
- Ensure environment variables are set in your deployment environment
- The backend includes Supabase Edge Functions for serverless deployment

## Testing

### Backend Tests
```bash
# Test chat functionality
npm run test

# Test contact form
npm run test:contact

# Test frontend integration
npm run test:frontend
```

### Manual Testing
1. Start both frontend and backend
2. Open http://localhost:8080
3. Test the chatbot functionality
4. Test the contact form
5. Check browser console for any errors

## Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports 3000 and 8080 are available
2. **CORS Issues**: Check that the backend CORS configuration includes your frontend URL
3. **Environment Variables**: Ensure all required environment variables are set
4. **Dependencies**: Run `npm run install:all` to install all dependencies

### Logs
- Backend logs: Check terminal running the backend server
- Frontend logs: Check browser console and terminal running Vite
- Supabase logs: Check Supabase dashboard for Edge Function logs
