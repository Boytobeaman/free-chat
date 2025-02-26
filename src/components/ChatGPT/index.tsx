import React from 'react'

import { ChatGPTProps, ChatRole } from './interface'
import MessageItem from './MessageItem'
import SendBar from './SendBar'
import { useChatGPT } from './useChatGPT'

import './index.less'
import 'highlight.js/styles/atom-one-dark.css'

const ChatGPT = (props: ChatGPTProps) => {
  const { loading, disabled, messages, currentMessage, onSend, onClear, onStop } = useChatGPT(props)

  return (
    <div className="chat-wrapper">
      <div className="chat-message-wrap">
        {messages.map((message, index) => (
          <MessageItem key={index} message={message} />
        ))}
        {currentMessage.current && (
          <MessageItem message={{ content: currentMessage.current, role: ChatRole.Assistant }} />
        )}
      </div>
      <SendBar
        loading={loading}
        disabled={disabled}
        onSend={onSend}
        onClear={onClear}
        onStop={onStop}
      />
      <div className="wei-chat">
        <p className='sponsor'>如果这个网站帮到了您，欢迎赞助，非常感谢！ 这样服务就能永久免费下去！！！</p>
        <img src="/wei-c-code.png" alt="免费chatgpt" />
      </div>
    </div>
  )
}

export default ChatGPT
