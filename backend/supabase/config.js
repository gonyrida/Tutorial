// Default configuration for Supabase functions
export default {
  // Gemini API configuration
  geminiApiKey: process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '',
  
  // Default model
  geminiModel: process.env.GEMINI_MODEL || 'gemini-1.5-flash-latest',
  
  // Server configuration
  port: process.env.PORT || 3000,
  
  // CORS configuration
  corsOrigin: process.env.CORS_ORIGIN || '*'
};
