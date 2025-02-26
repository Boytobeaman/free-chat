import ChatGPT from '@/components/ChatGPT'
import { Layout } from 'antd'
import { Content } from 'antd/lib/layout/layout'
import Head from 'next/head'
import FooterBar from '@/components/FooterBar'
import HeaderBar from '@/components/HeaderBar'

import styles from './index.module.less'

export default function Home() {
  return (
    <Layout hasSider className={styles.layout}>
      <Head>
        <title>免费ChatGPT在线,免登陆chatgpt</title>
        <meta name="description" content="免费ChatGPT在线,免登陆chatgpt,ChatGPT4 国内网页版在线使用，国内用户可以访问，无需任何特殊工具" />
      </Head>
      <Layout>
        <HeaderBar />
        <Content className={styles.main}>
          <ChatGPT fetchPath="/api/chat-completion" />
        </Content>
        <FooterBar />
      </Layout>
    </Layout>
  )
}
