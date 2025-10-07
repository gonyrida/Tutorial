import dotenv from 'dotenv';

dotenv.config();

const config = {
  chatbotApiKey: process.env.CHATBOT_API_KEY,
  geminiApiKey: process.env.GEMINI_API_KEY,
  youtubeApiKey: process.env.YOUTUBE_API_KEY,
  bookApiUrl: process.env.BOOK_API_URL,
  articleApiKey: process.env.ARTICLE_API_KEY,
  gnewsApiKey: process.env.GNEWS_API_KEY,
  courseApiUrl: process.env.COURSE_API_URL,
  googleBooksApiKey: process.env.GOOGLE_BOOKS_API_KEY,
  kaggleApiKey: process.env.KAGGLE_API_KEY,
};

export default config;
