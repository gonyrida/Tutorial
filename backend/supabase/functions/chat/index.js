import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";
import config from "../config.js";
import path from "path";
import { fileURLToPath } from "url";

// --- Load .env from project root ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootEnvPath = path.resolve(__dirname, "../../../../.env");
dotenv.config({ path: rootEnvPath });

// --- Express app setup ---
const app = express();

// --- Allowed Origins ---
const allowedOrigins = [
  "https://tutorialassistance3.onrender.com",
  "https://tutorialassistance5.onrender.com", // Add this
  "http://localhost:8080",
];

// --- CORS Setup ---
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("❌ Blocked by CORS:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

// --- Middleware ---
app.use(express.json());
app.use((req, _res, next) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.url} Origin: ${
      req.headers.origin || "n/a"
    }`
  );
  next();
});

// --- Routes ---
app.get("/", (_req, res) => {
  res.status(200).send("OK");
});

app.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    const GEMINI_API_KEY =
      process.env.GEMINI_API_KEY ||
      process.env.VITE_GEMINI_API_KEY ||
      config.geminiApiKey;

    if (!GEMINI_API_KEY) {
      console.error("❌ Gemini API key missing");
      return res.status(500).json({
        message:
          "Sorry, the AI service is not configured yet. Please set GEMINI_API_KEY.",
      });
    }

    console.log(
      "Processing chat request with",
      messages?.length || 0,
      "messages"
    );

    const systemInstruction = {
      role: "user",
      parts: [
        {
          text: "You are Rida Assistance, a helpful AI assistant for developers. Keep your responses concise, practical, and dev-focused.",
        },
      ],
    };

    const contents = Array.isArray(messages)
      ? messages.map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: String(m.content ?? "") }],
        }))
      : [];

    const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      GEMINI_MODEL
    )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          role: "system",
          parts: systemInstruction.parts,
        },
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", response.status, errorText);

      let errorMessage =
        "Sorry, I'm having trouble generating a response right now.";
      if (response.status === 401 || response.status === 403) {
        errorMessage =
          "The AI service rejected the request. Check that the API key is valid.";
      } else if (response.status === 429) {
        errorMessage = "Rate limit exceeded. Please try again later.";
      }

      return res.status(response.status).json({ message: errorMessage });
    }

    const data = await response.json();
    const parts =
      data?.candidates?.[0]?.content?.parts?.map((p) => p?.text || "") || [];
    const message =
      parts.join("").trim() || "Sorry, I could not generate a response.";

    console.log("✅ Successfully generated response");
    res.json({ message });
  } catch (error) {
    console.error("❌ Chat function error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({
      message: `Sorry, an error occurred: ${errorMessage}`,
    });
  }
});

// --- Start server ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
