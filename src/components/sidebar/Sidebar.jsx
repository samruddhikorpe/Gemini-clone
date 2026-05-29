import React, { useState, useContext } from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'

const Sidebar = () => {
  const [extended, setExtented] = useState(false)
  const { prevPrompts, onSent, newChat } = useContext(Context)

  return (
    <div className='sidebar'>
      <div className='top'>
        <img onClick={() => setExtented(prev => !prev)} className='menu' src={assets.menu_icon} alt='' />

        <div onClick={newChat} className='newchat'>
          <img src={assets.plus_icon} alt='' />
          {extended ? <p>New Chat</p> : null}
        </div>

        {extended ? (
          <div className='recent'>
            <p className='recent-title'>Recent</p>
            {prevPrompts.map((item, index) => (
              <div key={index} onClick={() => onSent(item)} className='recent-entry'>
                <img src={assets.message_icon} alt='' />
                <p>{item.slice(0, 18)}...</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default Sidebar
