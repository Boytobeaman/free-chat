import React, { KeyboardEventHandler, useRef } from 'react'
import { Button } from 'antd';
import { ClearOutlined, SendOutlined } from '@ant-design/icons'
import Link from 'next/link'
import { ChatRole, SendBarProps } from './interface'
import Show from './Show'

const mostAskedQuestions = [
  "如何成为有钱人",
  "为什么穷人越多富人越富",
  "未来有哪些泡沫会破灭",
  "为什么打工发不了财",
  "有哪些谣言坑惨了我们",
  "如何让人生不留遗憾",
  "男女之间有没有纯友谊",
  "如何追到自己喜欢的女生",
  "仿制药真的比原研药差吗",
  "如何改善睡眠质量",
  "你觉得人类未来会怎样",
  "如何与伴侣更好的沟通",
  "推荐一部好看的电影",
  "有哪些比较合适的副业",
]

const SendBar = (props: SendBarProps) => {
  const { loading, disabled, onSend, onClear, onStop } = props

  const inputRef = useRef<HTMLTextAreaElement>(null)

  const onInputAutoSize = () => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto'
      inputRef.current.style.height = inputRef.current.scrollHeight + 'px'
    }
  }

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.style.height = 'auto'
      setTimeout(() => {
        inputRef?.current?.scrollIntoView({
          behavior: 'smooth', // 平滑滚动
          block: 'center',    // 垂直对齐方式
          inline: 'nearest'   // 水平对齐方式
        });
      }, 500);
      
      onClear()
    }
  }

  const handleSend = () => {
    const content = inputRef.current?.value
    if (content) {
      inputRef.current!.value = ''
      inputRef.current!.style.height = 'auto'
      onSend({
        content,
        role: ChatRole.User
      })
    }
  }

  const onKeydown: KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    if (e.shiftKey) {
      return
    }

    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      handleSend()
    }
  }

  return (
    <Show
      fallback={
        <div className="thinking">
          <div className="loader"></div>
          <span>Please wait ...</span>
          <div className="stop" onClick={onStop}>
            Stop
          </div>
        </div>
      }
      loading={loading}
    >
      <div className="send-bar-wrap">
        <div className="send-bar">
          <textarea
            ref={inputRef!}
            className="input bg-white"
            disabled={disabled}
            placeholder="Shift + Enter 换行"
            autoComplete="off"
            rows={1}
            onKeyDown={onKeydown}
            onInput={onInputAutoSize}
          />
          <button className="button flex items-center" title="Send" disabled={disabled} onClick={handleSend}>
            <SendOutlined />
            发送
          </button>
          <button className="button" title="Clear" disabled={disabled} onClick={handleClear}>
            <ClearOutlined />
          </button>
        </div>
        <div className='most-ask-q'>
          {mostAskedQuestions.map((item) => 
          (<Button shape="round" key={item} onClick={() =>{
            if(inputRef.current){
              inputRef.current.value=item
              handleSend()
            }
          }}>
            {item}
          </Button>
          ))}
          <div className='text-center'>
            <span className='keyword'><Link href="/chatgpt-prompts" className="!underline">更多 gpt指令 </Link></span>
          </div>
        </div>
      </div>
      
    </Show>
  )
}

export default SendBar
