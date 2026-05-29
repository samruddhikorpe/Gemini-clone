import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("VITE_GEMINI_API_KEY is missing. Check .env and restart Vite.");

}

const ai = new GoogleGenAI({ apiKey });

let isRequestInProgress = false;

const runChat = async (prompt) => {
  if(isRequestInProgress){
    throw new Error("Please wait before sending anther message");
  }
   
 isRequestInProgress = true;
 try {

  const model = "gemini-2.5-flash";

  const config = {
    temperature: 1.1,
  };

  const contents = [
    {
      role: "user",
      parts: [{ text: prompt }],
    },
  ];

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
});

return response.text;
  
  let fullResponse = "";

  for await (const chunk of response) {
    if (chunk.text) {
      fullResponse += chunk.text;
    }
  }
  console.log(fullResponse);
  return fullResponse;

  } 
  finally{
    //to allow next request after completion
    setTimeout(() =>{
      isRequestInProgress = false;
    }, 5000);
  }
};

export default runChat;



