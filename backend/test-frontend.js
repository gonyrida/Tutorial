// Test script to verify frontend integration
console.log("Testing frontend integration...");

// Test the sendChat function
import { sendChat } from './src/lib/ai.ts';

const testMessages = [
  { role: "user", content: "Hello, can you help me with React?" }
];

sendChat(testMessages)
  .then(response => {
    console.log("✅ Frontend integration working:", response.message);
  })
  .catch(error => {
    console.error("❌ Frontend integration error:", error.message);
  });
