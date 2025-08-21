// To run this code you need to install the following dependencies:
// npm install @google/genai mime
// npm install -D @types/node
// configs/AiModel.js
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const model = 'gemini-2.5-pro';

export async function sendMessage(promptText) {
  const contents = [
    {
      role: "user",
      parts: [{ text: promptText }],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    contents,
  });

  let fullText = "";
  for await (const chunk of response) {
    fullText += chunk.text;
  }

  // Optional: Strip markdown formatting if AI wraps response in ```json ... ```
  const cleanText = fullText.replace(/```json|```/g, "").trim();

  return cleanText;
}
