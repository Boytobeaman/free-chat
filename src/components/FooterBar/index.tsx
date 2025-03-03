import React from 'react'

import { Layout, Typography, Card, List } from 'antd';
import Link from 'next/link'
import VersionBar from './VersionBar'

const { Title, Paragraph } = Typography;
const { Footer } = Layout

const FooterBar = () => {

  const features = [
    '完整的中文支持，自然流畅的对话体验',
    '无需登陆，免费gpt在线',
    '快速响应，稳定可靠的服务器连接',
    '简洁直观的用户界面，无需复杂设置',
    '支持多种对话场景，满足学习、工作、娱乐等需求',
    '定期更新，持续优化用户体验'
  ];

  const keywords = [
    'ChatGPT中文版',
    'ChatGPT网页版',
    'ChatGPT在线',
    'AI对话助手',
    '中文ChatGPT',
    'OpenAI中文',
    '人工智能对话'
  ];

  return (
    <Footer className='footer'>
      {/* <VersionBar className={styles.versionBar} /> */}

      <div className="">
        <Card className='mainCard'>
          <Typography>
            <Title level={3}>ChatGPT中文版 - 您的智能AI对话助手</Title>
            
            <Paragraph className='intro'>
              欢迎访问ChatGPT中文版 - 您的智能AI对话助手。我们提供最新、最稳定的ChatGPT网页版服务，
              支持中文对话交互，让您轻松体验OpenAI强大的人工智能技术。作为专业的ChatGPT中文在线平台，
              我们为用户提供流畅的中文输入体验、准确的对话响应和丰富的应用场景。
            </Paragraph>

            <Title level={4}>我们的ChatGPT网页版具有以下特点：</Title>
            <List
              dataSource={features}
              renderItem={(item) => (
                <List.Item className="listItem">
                  • {item}
                </List.Item>
              )}
            />
            <Paragraph className="conclusion">
              无论您是学生、职场人士还是对AI技术感兴趣的用户，都能在这里找到ChatGPT的强大应用价值。
              立即体验ChatGPT中文版，开启您的AI智能对话之旅！
            </Paragraph>

            <div className="keywords">
              <span className='keyword'><Link href="/chatgpt-prompts">gpt 指令大全 </Link></span>
              {keywords.map((keyword, index) => (
                <span key={index} className="keyword">{keyword}</span>
              ))}
            </div>
          </Typography>
          <div className="wei-chat">
            <p className='sponsor'>如果这个网站帮到了您，欢迎赞助，非常感谢！ 这样服务就能永久免费下去！！！</p>
            <img src="/wei-c-code.png" alt="免费chatgpt" />
          </div>
        </Card>
        
    </div>
    
    </Footer>
  )
}

export default FooterBar
