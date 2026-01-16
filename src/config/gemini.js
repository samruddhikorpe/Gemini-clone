import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 🔹 Declare runChat function
export async function runChat(userInput) {
  const tools = [
    {
      googleSearch: {},
    },
  ];

  const config = {
    thinkingConfig: {
      thinkingLevel: "HIGH",
    },
    tools,
  };

  const model = "gemini-3-flash-preview";

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: userInput, // dynamic input
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });

  // 🔹 Stream response
  for await (const chunk of response) {
    if (chunk.text) {
      process.stdout.write(chunk.text); // better for chat-like output
    }
  }

  console.log("\n"); // new line after response
}

// 🔹 Call runChat
export default runChat("Explain JavaScript in simple words");
