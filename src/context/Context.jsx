import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
const [input, setInput] = useState("");
const [recentPrompt, setRecentPrompt] = useState("");
const [prevPrompts, setPrevPrompts] = useState([]);
const [showResult, setShowresult] = useState(false);
const [loading, setLoading] = useState(false);
const [resultData, setResultData] = useState("");

const newChat = () => {
setLoading(false);
setShowresult(false);
setResultData("");
setInput("");
};

const onSent = async (prompt) => {
const currentPrompt = prompt || input;


if (!currentPrompt || !currentPrompt.trim()) return;

setLoading(true);
setShowresult(true);
setResultData("");
setRecentPrompt(currentPrompt);

if (!prevPrompts.includes(currentPrompt)) {
  setPrevPrompts((prev) => [...prev, currentPrompt]);
}

try {
  const response = await runChat(currentPrompt);

  if (response) {
    setResultData(response);
  } else {
    setResultData("No response received.");
  }

} catch (error) {
  console.error("Gemini Error:", error);

  if (
    error?.message?.includes("503") ||
    error?.message?.includes("UNAVAILABLE")
  ) {
    setResultData(
      "⚠️ Gemini servers are busy right now. Please try again after a few moments."
    );
  } else {
    setResultData(
      "⚠️ Something went wrong while generating the response."
    );
  }
} finally {
  setLoading(false);
  setInput("");
}


};

const contextValue = {
prevPrompts,
setPrevPrompts,
onSent,
recentPrompt,
showResult,
loading,
resultData,
input,
setInput,
newChat,
};

return (
<Context.Provider value={contextValue}>
{props.children}
</Context.Provider>
);
};

export default ContextProvider;
