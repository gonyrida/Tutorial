export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  message: string;
}

/**
 * Send chat messages to the Express server and get Gemini's reply.
 * - Adds timeout protection
 * - Normalizes and surfaces server errors
 */
export async function sendChat(
  messages: ChatMessage[],
  opts: { timeoutMs?: number } = {}
): Promise<ChatResponse> {
  const { timeoutMs = 60000 } = opts;
  const API_BASE = (import.meta as any).env?.VITE_CHAT_API_URL || 'https://tutorialassistance2.onrender.com';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server error (${response.status}): ${errorText}`);
    }

    const data = await response.json();

    if (!data || typeof data.message !== "string") {
      throw new Error("Malformed response from AI service.");
    }

    return { message: data.message };
  } catch (err: unknown) {
    // Normalize common network and API errors into friendly messages
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("The AI request timed out. Please try again.");
    }
    if (err instanceof TypeError) {
      // Fetch network errors
      throw new Error("Unable to reach the AI service. Check your internet or server.");
    }
    if (err instanceof Error) {
      const lower = err.message.toLowerCase();
      if (lower.includes("unauthorized") || lower.includes("401")) {
        throw new Error("AI service rejected the request (invalid credentials). Verify your Gemini key.");
      }
      if (lower.includes("forbidden") || lower.includes("403")) {
        throw new Error("Access to AI service is forbidden. Check API key permissions.");
      }
      if (lower.includes("server error") || lower.includes("500")) {
        throw new Error("AI service encountered an error. Please try again later.");
      }
      throw err;
    }
    throw new Error("Unexpected error while contacting AI service.");
  } finally {
    clearTimeout(timeout);
  }
}
