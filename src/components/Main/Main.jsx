import React, { useContext } from 'react'
import ReactMarkdown from 'react-markdown'
import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'

const Main = () => {

    const {
        onSent,
        recentPrompt,
        showResult,
        loading,
        resultData,
        setInput,
        input
    } = useContext(Context)

    return (
        <div className='main'>

            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt="" />
            </div>

            <div className="main-container">

                {!showResult ? (
                    <>
                        <div className="greet">
                            <p><span>Hello</span></p>
                            <p>How Can I Help You Today?</p>
                        </div>

                        <div className="cards">

                            <div className="card">
                                <p>Suggest beautiful places to visit on my next road trip</p>
                                <img src={assets.compass_icon} alt="" />
                            </div>

                            <div className="card">
                                <p>Briefly summarize the concept of urban planning</p>
                                <img src={assets.bulb_icon} alt="" />
                            </div>

                            <div className="card">
                                <p>Brainstorm team bonding activities for a work retreat</p>
                                <img src={assets.message_icon} alt="" />
                            </div>

                            <div className="card">
                                <p>Improve the readability of the following code</p>
                                <img src={assets.code_icon} alt="" />
                            </div>

                        </div>
                    </>
                ) : (

                    <div className='result'>

                        <div className="result-title">
                            <img src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>

                        <div className="result-data">

                            <img src={assets.gemini_icon} alt="" />

                            {
                                loading ? (
                                    <div className='loader'>
                                        <hr />
                                        <hr />
                                        <hr />
                                    </div>
                                ) : (
                                    <div className="markdown-content">
                                        <ReactMarkdown>
                                            {resultData}
                                        </ReactMarkdown>
                                    </div>
                                )
                            }

                        </div>

                    </div>

                )}

                <div className="main-bottom">

                    <div className="search-box">

                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder='Enter prompt here'
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    onSent()
                                }
                            }}
                        />

                        <div>
                            <img src={assets.gallery_icon} alt="" />
                            <img src={assets.mic_icon} alt="" />
                            <img
                                onClick={() => onSent()}
                                src={assets.send_icon}
                                alt=""
                            />
                        </div>

                    </div>

                    <p className="bottom-info">
                        Gemini may display inaccurate information, including about people, so double-check its responses.
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Main