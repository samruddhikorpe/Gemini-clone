import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider =(props)=>{

    const[input,setInput] = useState("");
    const [recentPrompt,setRecentPrompt] = useState("");
    const[prevPrompts,setPrevPrompts] = useState([]);
    const[showResult,setShowresult] = useState(false);
    const[loading,setLoading] = useState(false);
    const[resultData,setResultData] = useState("");

    const delayPara =(index,nextWord) => {

    }
    const onSent = async (prompt) =>{
        setResultData("")
        setLoading(true)
        setShowresult(true)
        setRecentPrompt(input)
        // to make main words bold
        const fullResponse =await runChat(input)
        let fullResponseArray = fullResponse.split("**");
        let newResponse ="";
        for(let i=0; i < fullResponseArray.length; i++)
        {
            if(i===0||i%2 !==1){
                newResponse += fullResponse[i];
            }
            else{
                newResponse += "<b>" + fullResponseArray[i] + "</b>";
            }

        }
        setResultData(newResponse)
        setLoading(false)
        setInput("")
    }
  
    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput

    }
    return(

        <Context.Provider value={contextValue}>
         {props.children}
        </Context.Provider>


    )
}

export default ContextProvider