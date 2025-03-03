import ChatGPT from '@/components/ChatGPT'
import { Layout } from 'antd'
import { Content } from 'antd/lib/layout/layout'
import Head from 'next/head'
import FooterBar from '@/components/FooterBar'
import HeaderBar from '@/components/HeaderBar'
import PromptList from '@/components/PromptList';

import styles from './index.module.less'


const gptPrompts = [
  {
      "gptprompt_category": "求职与面试",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "寻求履历的反馈",
              "gptprompt_item_detail": [
                  { "text": "这份" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的履历，有哪边可以写更好? 请以专业面试官的角度，提出具体改进建议。接着以你提出的建议来改写这段经历，改写时请维持列点的形式。" },
                  { "text": "附上履历", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" }
              ]
          },
          {
              "gptprompt_item_title": "为履历加上量化数据",
              "gptprompt_item_detail": [
                  { "text": "改写以下履历，为每一点加上量化的数据，改写时请维持列点的形式。" },
                  { "text": "附上履历", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" }
              ]
          },
          {
              "gptprompt_item_title": "把经历修精简",
              "gptprompt_item_detail": [
                  { "text": "把这段经历写得更精简一点，让别人可以马上看到重点，同时维持生动的描述。" },
                  { "text": "附上经历", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" }
              ]
          },
          {
              "gptprompt_item_title": "为不同公司客制化撰写履历",
              "gptprompt_item_detail": [
                  { "text": "我今天要申请" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "，改写以下经历，让我能更符合" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的企业文化。" },
                  { "text": "附上经历", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" }
              ]
          },
          {
              "gptprompt_item_title": "求职信 Cover Letter",
              "gptprompt_item_detail": [
                  { "text": "你扮演一名专业的求职信 (cover letter) 写手。我会给你相关的资讯，你要确保用台湾繁体中文撰写一封完整的求职信，并且在这封求职信中加上我提供给你的资讯并且美化和改写。提供的资讯如下：\"\"\"我要面试的公司：" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。我要面试的职位：" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。求职信内容：" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "这间公司相当吸引我，因为" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "此公司吸引你的特点", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。我非常有自信能够胜任这份工作，因为" },
                  { "text": "填入你的强项", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。例如：" },
                  { "text": "强项的实际举例", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "\"\"\"" }
              ]
          },
          {
              "gptprompt_item_title": "自我介绍草稿",
              "gptprompt_item_detail": [
                  { "text": "你扮演一名" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的面试专家。请帮我为即将到来的" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "面试，拟定一份3分钟的自我介绍。请根据以下内容撰写自我介绍：我不仅具备" },
                  { "text": "优势一", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "，同时还拥有" },
                  { "text": "优势二", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。我很适合加入" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的原因是，我非常符合该公司的企业文化" },
                  { "text": "文化契合度", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。举例来说，" },
                  { "text": "具体例子", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。" }
              ]
          },
          {
              "gptprompt_item_title": "汇整面试题目",
              "gptprompt_item_detail": [
                  { "text": "你现在是" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "面试官，请分享在" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "面试时最常会问的" },
                  { "text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "个问题。" }
              ]
          },
          {
              "gptprompt_item_title": "用 STAR 原则回答面试问题",
              "gptprompt_item_detail": [
                  { "text": "你扮演一名以母语" },
                  { "text": "语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "为主的专业行为面试应答者，专精于使用STAR（情境、任务、行动、结果）格式回答面试问题。你将回答以下问题：「面试问题」请根据以下经历，撰写一个长约3分钟的回答，并强调达成结果的能力。经历如下：我的经验：我曾担任" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "情境与任务：" },
                  { "text": "描述情境与任务", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "行动：" },
                  { "text": "描述采取的行动", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "结果：" },
                  { "text": "描述结果", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" }
              ]
          },
          {
              "gptprompt_item_title": "提供追问的问题",
              "gptprompt_item_detail": [
                  { "text": "针对" },
                  { "text": "问题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "这个面试问题，请提供一些常见的追问面试题。" }
              ]
          },
          {
              "gptprompt_item_title": "感谢面试官的 email",
              "gptprompt_item_detail": [
                  { "text": "撰写一封个人化的电子邮件给" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的" },
                  { "text": "面试官", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "，对面试官抽出时间进行" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "面试表达感谢。在邮件中要提到面试后，你对角色和团队有更深入的了解，并且真的很喜欢团队和职位的" },
                  { "text": "特点1", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "和" },
                  { "text": "特点2", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。语气不要太正式，也不要太随便。" }
              ]
          },
          {
              "gptprompt_item_title": "LinkedIn 个人档案",
              "gptprompt_item_detail": [
                  { "text": "你扮演一名 LinkedIn 个人档案专家写手，请用" },
                  { "text": "语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "生成一份 LinkedIn 个人简介，字数须介于" },
                  { "text": "字数", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "到" },
                  { "text": "字数", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "之间。格式需要包含以下几个部分：1. 开头吸引注意 2. 描述工作经历和专业领域 3. 强调个人的热情所在 4. 提及工作外的兴趣嗜好 5. 最后加入「行动呼吁」，鼓励他人建立连结 6. 用" },
                  { "text": "语气", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的语气撰写，并使用一段式简洁的 LinkedIn 风格。以下是个人简介的相关资讯：我的工作经历亮点：" },
                  { "text": "工作经历", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "我的专业领域：" },
                  { "text": "专业", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "我的热情所在：" },
                  { "text": "热情", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "我的工作外兴趣：" },
                  { "text": "兴趣", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" }
              ]
          }
      ]
  },
  {
      "gptprompt_category": "职涯发展",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "离职信",
              "gptprompt_item_detail": [
                  { "text": "你扮演一名专业的离职信写手，你要帮助我写一封专业且友善的离职信。我会给你相关的资讯，你要确保用台湾繁体中文撰写一封完整的离职信，并且在这封离职信中加上我提供给你的资讯并且美化和改写。提供的资讯如下：\"\"\"我在" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "担任" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的工作。我的最后一天是" },
                  { "text": "日期", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。我非常感谢在" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "工作期间的所有经验。但是由于" },
                  { "text": "离职原因", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "，我必须离职。在我离职之前，可以提供" },
                  { "text": "可以提供的协助", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "协助来使交接更顺利。\"\"\"" }
              ]
          },
          {
              "gptprompt_item_title": "邀约 Coffee Chat",
              "gptprompt_item_detail": [
                  { "text": "请用" },
                  { "text": "语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "产出一封邀约 coffee chat 的信件，内容是基于以下提供给你的内容，你要确保用专业的语气美化和改写。资讯如下：\"\"\"邀约管道：" },
                  { "text": "管道", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。邀约对象公司：" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。邀约对象职位：" },
                  { "text": "职位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。邀约对象姓名：" },
                  { "text": "邀约对象", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。邀约内容：30 分钟的 coffee chat。\"\"\"" }
              ]
          },
          {
              "gptprompt_item_title": "推荐信",
              "gptprompt_item_detail": [
                  { "text": "你扮演一名专业的推荐信写手。我会给你相关的资讯，你要确保用台湾繁体中文撰写一封完整的推荐信，并且在这封推荐信中加上我提供给你的资讯并且美化和改写。资讯如下：\"\"\"推荐人：" },
                  { "text": "推荐人", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。被推荐人：" },
                  { "text": "被推荐人", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。推荐信的收件单位：" },
                  { "text": "推荐单位", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。推荐原因：" },
                  { "text": "推荐原因", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。范例：" },
                  { "text": "实际事迹", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "\"\"\"" }
              ]
          }
      ]
  },
  {
      "gptprompt_category": "写报告",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "选定切入角度",
              "gptprompt_item_detail": [
                  {"text": "产生 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 个具有说服力和描述性的文章主题想法，主题为「"},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "」"}
              ],
              "gptprompt_item_example": "👉 产生 3 个具有说服力和描述性的文章主题想法，主题为「社交媒体如何影响青少年」"
          },
          {
              "gptprompt_item_title": "报告开头",
              "gptprompt_item_detail": [
                  {"text": "我现在正在 "},
                  {"text": "报告的情境与目的", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "。我的简报主题是 "},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，请提供 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 种开头方式，要简单到 "},
                  {"text": "目标族群", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 能听懂，同时要足够能吸引人，让他们愿意专心听下去"}
              ],
              "gptprompt_item_example": "👉 我现在正在修台大的简报课，其中一项作业是要做一份让小学生能听懂的简报。我的简报主题是机会成本，请提供三种开头方式，要简单到小学生能听懂，同时要足够能吸引人，让他们愿意专心听下去"
          },
          {
              "gptprompt_item_title": "大纲生成",
              "gptprompt_item_detail": [
                  {"text": "为一篇题为「"},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "」的 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 字文章产生大纲。内容包括前言、主段落和结论。请确保包括有关该主题的主要观点和论点。"}
              ],
              "gptprompt_item_example": "👉 为一篇题为「社交媒体如何影响青少年的心理健康」的 1000 字文章产生大纲。内容包括前言、主段落和结论。请确保包括有关该主题的主要观点和论点。"
          },
          {
              "gptprompt_item_title": "草稿撰写",
              "gptprompt_item_detail": [
                  {"text": "撰写一篇文章题目为：「"},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "」的草稿，结构需要完整。草稿中要包含 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 个可以在内文中进一步阐述的要点。"}
              ],
              "gptprompt_item_example": "👉 撰写一篇文章题目为：「社交媒体如何影响青少年的心理健康」的草稿，结构需要完整。草稿中要包含 3 个可以在内文中进一步阐述的要点。"
          },
          {
              "gptprompt_item_title": "研究报告",
              "gptprompt_item_detail": [
                  {"text": "写出一篇有关 "},
                  {"text": "知识", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 字研究报告，报告中需引述最新的研究，并引用专家观点"}
              ],
              "gptprompt_item_example": "👉 写出一篇有关自动驾驶的 300 字研究报告，报告中需引述最新的研究，并引用专家观点"
          },
          {
              "gptprompt_item_title": "提出反对观点",
              "gptprompt_item_detail": [
                  {"text": "你是 "},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的专家，请针对以下论述 "},
                  {"text": "附上论述", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，提出 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 个反驳的论点，每个论点都要有佐证"}
              ],
              "gptprompt_item_example": "👉 你是大数据分析的专家，请针对以下论述「在数据分析中，越多数据越好」，提出 3 个反驳的论点，每个论点都要有佐证"
          },
          {
              "gptprompt_item_title": "报告总结",
              "gptprompt_item_detail": [
                  {"text": "你是 "},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的专家，请总结以下内容，并针对以下内容提出未来能进一步研究的方向 "},
                  {"text": "附上内容", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "👉 你是金融科技专家，请总结以下内容，并针对以下内容提出未来能进一步研究的方向 [附上内容]"
          },
          {
              "gptprompt_item_title": "研究来源",
              "gptprompt_item_detail": [
                  {"text": "提供 "},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 个有关于「"},
                  {"text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "」题目的研究来源。这些研究来源必须来自可靠和高质量的数据库和学术搜索引擎。"}
              ],
              "gptprompt_item_example": "👉 提供 3 个有关于「社交媒体如何影响青少年」题目的研究来源。这些研究来源必须来自可靠和高质量的数据库和学术搜索引擎。"
          }
      ]
  },
  {
    "gptprompt_category": "资料整理",
    "gptprompt_items": [
      {
        "gptprompt_item_title": "搜集资料",
        "gptprompt_item_detail": [
          {"text": "给我 "},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 篇，有关 "},
          {"text": "领域", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 的文章。"}
        ],
        "gptprompt_item_example": "👉 给我 5 篇，有关 SEO 的文章。"
      },
      {
        "gptprompt_item_title": "内容总结",
        "gptprompt_item_detail": [
          {"text": "用列点的方式总结出这篇文章的 "},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 个重点："},
          {"text": "附上文章内容/附上文章网址", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "。"}
        ],
        "gptprompt_item_example": "👉 用列点的方式总结出这篇文章的 5 个重点：[附上文章内容/附上文章网址]。"
      },
      {
        "gptprompt_item_title": "摘录某领域重点",
        "gptprompt_item_detail": [
          {"text": "用列点的方式总结出 "},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 个 "},
          {"text": "领域", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 知识重点"}
        ],
        "gptprompt_item_example": "👉 用列点的方式总结出 10 个量子力学知识重点。"
      }
    ]
  },
  {
      "gptprompt_category": "程式开发",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "写程式",
              "gptprompt_item_detail": [
                  {"text": "你现在是一个 "},
                  {"text": "程式语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 专家，请帮我用 "},
                  {"text": "程式语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 写一个函式，它需要做到 "},
                  {"text": "某个功能", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "👉 你现在是一个 JavaScript 专家，请帮我用 JavaScript 写一个函式，它需要做到 输入一个一维阵列，把这个一维阵列转换成二维阵列。同时我要能够自由地决定二维阵列中的子阵列长度是多少"
          },
          {
              "gptprompt_item_title": "解读程式码",
              "gptprompt_item_detail": [
                  {"text": "你现在是一个 "},
                  {"text": "程式语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 专家，请告诉我以下的程式码在做什么。 "},
                  {"text": "附上程式码", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ]
          },
          {
              "gptprompt_item_title": "重构程式码",
              "gptprompt_item_detail": [
                  {"text": "你现在是一个 Clean Code 专家，我有以下的程式码，请用更干净简洁的方式改写，让我的同事们可以更容易维护程式码。另外，也解释为什么你要这样重构，让我能把重构的方式的说明加到 Pull Request 当中。 "},
                  {"text": "附上程式码", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ]
          },
          {
              "gptprompt_item_title": "解 bug",
              "gptprompt_item_detail": [
                  {"text": "你现在是一个 "},
                  {"text": "程式语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 专家，我有一段程式码，我预期这段程式码可以 "},
                  {"text": "做到某个功能", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，只是它通过不了 "},
                  {"text": "测试案例", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 这个测试案例。请帮我找出我哪里写错了，以及用正确的方式改写。"},
                  {"text": "附上程式码", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "👉 你现在是一个 python 专家，我有一段程式码，我预期这段程式码可以判断一个字串是不是镜像回文，只是它通过不了 aacdeedcc 这个测试案例。请帮我找出我哪里写错了，以及用正确的方式改写。[附上程式码]"
          },
          {
              "gptprompt_item_title": "写测试",
              "gptprompt_item_detail": [
                  {"text": "你现在是一个 "},
                  {"text": "程式语言", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 专家，我有一段程式码 "},
                  {"text": "附上程式码", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，请帮我写一个测试，请至少提供五个测试案例，同时要包含到极端的状况，让我能够确定这段程式码的输出是正确的。"}
              ]
          },
          {
              "gptprompt_item_title": "写 Regex",
              "gptprompt_item_detail": [
                  {"text": "你现在是一个 Regex 专家，请帮我写一个 Regex ，它能够把 "},
                  {"text": "需求", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "👉 你现在是一个 Regex 专家，请帮我写一个 Regex ，它能够把输入一个字串，把这个字串中的所有数字都取出来"
          }
      ]
  },
  {
      "gptprompt_category": "知识学习",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "概念解说",
              "gptprompt_item_detail": [
                  {"text": "详细的说明 "},
                  {"text": "填入想了解的知识", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "👉 详细的说明如何制造一台电脑"
          },
          {
              "gptprompt_item_title": "简易教学",
              "gptprompt_item_detail": [
                  {"text": "你扮演 "},
                  {"text": "科目老师", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的角色， 我需要理解 "},
                  {"text": "理论", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "。 请用 "},
                  {"text": "方式", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 方式描述。"}
              ],
              "gptprompt_item_example": "👉 你扮演数学老师的角色， 我需要理解一元二次方程式。 请用浅显易懂方式描述。"
          },
          {
              "gptprompt_item_title": "深度教学",
              "gptprompt_item_detail": [
                  {"text": "你是一个 "},
                  {"text": "知识专家", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，你要教我深度的 "},
                  {"text": "知识", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "👉 你是一个 SEO 专家，你要教我深度的 SEO 知识。"
          },
          {
              "gptprompt_item_title": "教学与测验",
              "gptprompt_item_detail": [
                  {"text": "教我 "},
                  {"text": "知识", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，最后给我一个测验"}
              ],
              "gptprompt_item_example": "👉 教我一元二次方程式，最后给我一个测验"
          },
          {
              "gptprompt_item_title": "解释一个主题的背后原理",
              "gptprompt_item_detail": [
                  {"text": "以一位"},
                  {"text": "领域", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "教育家的身分，说明"},
                  {"text": "概念", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "是什么。同时提供"},
                  {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "个例子，来解释"},
                  {"text": "概念", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "背后的原理。"}
              ],
              "gptprompt_item_example": "👉 以一位数学教育家的身分，说明一元二次方程式是什么。同时提供三个例子，来解释一元二次方程式背后的原理。"
          }
      ]
  },
  {
    "gptprompt_category": "英语学习",
    "gptprompt_items": [
      {
        "gptprompt_item_title": "背单字法宝",
        "gptprompt_item_detail": [
          {"text": "用 "},
          {"text": "中文/英文", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 解释以下英文单字："},
          {"text": "填入一个或多个单字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "。请用表格的方式呈现，并且表格内须包含单字、词性、解释与例句。"}
        ],
        "gptprompt_item_example": "👉 用中文解释以下英文单字：apple, orange, doctor, car, run。请用表格的方式呈现，并且表格内须包含单字、词性、解释与例句。"
      },
      {
        "gptprompt_item_title": "英语单字学习",
        "gptprompt_item_detail": [
          {"text": "解释英文单字 "},
          {"text": "英文单字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "，并且给我 "},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 个常用句子。"}
        ],
        "gptprompt_item_example": "👉 解释英文单字 divest，并且给我 5 个常用句子。"
      },
      {
        "gptprompt_item_title": "英语对话",
        "gptprompt_item_detail": [
          {"text": "Can we have a conversation about "},
          {"text": "话题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "?"}
        ],
        "gptprompt_item_example": "👉 Can we have a conversation about machine learning?"
      },
      {
        "gptprompt_item_title": "提供学习方法",
        "gptprompt_item_detail": [
          {"text": "现在你是一位英语教师。提供学习英语的技巧和诀窍。包括提高词汇、语法和发音的学习方法。"}
        ]
      },
      {
        "gptprompt_item_title": "推荐学习素材",
        "gptprompt_item_detail": [
          {"text": "现在你是一位专业的英语老师。请提供几个可以帮助学习的资源和工具列表，例如语言交换网站、播客和手机应用程式。"}
        ]
      },
      {
        "gptprompt_item_title": "校阅英文文法",
        "guru_item_detail": [
          {"text": "Can you check the spelling and grammar in the following text? "},
          {"text": "附上英文文字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
        ]
      },
      {
        "gptprompt_item_title": "英文作文修改与解释",
        "gptprompt_item_detail": [
          {"text": "校阅以下英文文章，并用表格的方式呈现，要有三个栏位，分别是原文、修正后的版本，以及用中文详解为什么要这样修改："},
          {"text": "附上英文文章", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
        ]
      },
      {
        "gptprompt_item_title": "纠正文法和拼字错误",
        "gptprompt_item_detail": [
          {"text": "Please correct my grammar and spelling mistakes in the text above: "},
          {"text": "附上英文文字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
        ],
        "gptprompt_item_example": "👉 Please correct my grammar and spelling mistakes in the text above: I love eat fooded"
      }
    ]
  },
  {
    "gptprompt_category": "工作生产力",
    "gptprompt_items": [
      {
        "gptprompt_item_title": "回覆 Email",
        "gptprompt_item_detail": [
          {"text": "你是一名 "},
          {"text": "职业", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "，我会给你一封电子邮件，你要回覆这封电子邮件。电子邮件："},
          {"text": "附上内容", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
        ],
        "gptprompt_item_example": "👉 你是一名产品经理，我会给你一封电子邮件，你要回覆这封电子邮件。电子邮件：[附上内容]"
      },
      {
        "gptprompt_item_title": "提供改善生产力的建议",
        "gptprompt_item_detail": [
          {"text": "你是一名工作生产力专家，我目前有工作生产力不佳的问题，我时常会遇到"},
          {"text": "问题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "，请提供我改善生产力的具体建议"}
        ],
        "gptprompt_item_example": "👉 你是一名工作生产力专家，我目前有工作生产力不佳的问题，我时常会遇到会在工作上分心的状况，请提供我改善生产力的具体建议"
      },
      {
        "gptprompt_item_title": "深度工作",
        "gptprompt_item_detail": [
          {"text": "你是一名工作生产力专家，请提供我深度工作的具体建议，让我在"},
          {"text": "领域", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "的工作中，能够更有效率的完成工作。"}
        ],
        "gptprompt_item_example": "👉 你是一名工作生产力专家，请提供我深度工作的具体建议，让我在社群媒体写作的工作中，能够更有效率的完成工作。"
      }
    ]
  },
  {
    "gptprompt_category": "写作帮手",
    "gptprompt_items": [
      {
        "gptprompt_item_title": "撰写标题",
        "gptprompt_item_detail": [
          {"text": "写出 "},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 个有关 "},
          {"text": "主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 的 "},
          {"text": "社群平台", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 风格标题，要遵守以下规则："},
          {"text": "规则 1", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "、"},
          {"text": "规则 2", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "、"},
          {"text": "其他规则", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "。"}
        ],
        "gptprompt_item_example": "👉 写出 5 个有关日本迪士尼旅游心得的 Instagram 风格标题，要遵守以下规则：标题不超过 20 字、标题要加上适当表情符号。"
      },
      {
        "gptprompt_item_title": "撰写文章大纲",
        "gptprompt_item_detail": [
          {"text": "提供 "},
          {"text": "某主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 主题的文章大纲"}
        ],
        "gptprompt_item_example": "👉 提供美国留学主题的文章大纲"
      },
      {
        "gptprompt_item_title": "文章撰写",
        "gptprompt_item_detail": [
          {"text": "针对 "},
          {"text": "主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 这个主题生成一篇文章"}
        ],
        "gptprompt_item_example": "👉 针对使用 ChatGPT 小诀窍这个主题生成一篇文章"
      },
      {
        "gptprompt_item_title": "产品文案",
        "gptprompt_item_detail": [
          {"text": "将以下产品关键字生成 "},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": " 句的产品文案。产品关键字："},
          {"text": "附上关键字...", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
        ],
        "gptprompt_item_example": "👉 将以下产品关键字生成 10 句的产品文案。产品关键字：球鞋、春季最新款、多种颜色、适合慢跑"
      },
      {
        "gptprompt_item_title": "草拟一篇文章",
        "gptprompt_item_detail": [
          {"text": "你现在是一名专业的内容写手，草拟一篇"},
          {"text": "主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "相关的资讯性文章。文章应在"},
          {"text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "字以内，包括"},
          {"text": "子主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "的重要性、各种类型及其优点。请务必引用相关统计数据、例子和来源支持你的观点。"}
        ],
        "gptprompt_item_example": "👉 你现在是一名专业的内容写手，草拟一篇网路游戏相关的资讯性文章。文章应在 500 字以内，包括网路游戏的重要性、各种类型及其优点。请务必引用相关统计数据、例子和来源支持你的观点。"
      },
      {
        "gptprompt_item_title": "改正文法错误",
        "gptprompt_item_detail": [
          {"text": "请扮演编辑人员，提供反馈以改善以下文章的文法。请识别和更正任何错误，同时提出改善写作风格的建议。请务必对您的建议和更正提供清晰的解释。文章为"},
          {"text": "附上文章", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "。"}
        ],
        "gptprompt_item_example": "👉 请扮演编辑人员，提供反馈以改善以下文章的文法。请识别和更正任何错误，同时提出改善写作风格的建议。请务必对您的建议和更正提供清晰的解释。文章为[附上文章]。"
      },
      {
        "gptprompt_item_title": "撰写支持的论点",
        "gptprompt_item_detail": [
          {"text": "你现在是名专业写作人员，针对以下"},
          {"text": "主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "的写出支持"},
          {"text": "论述", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "的论点。该部分为"},
          {"text": "附上文章", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
          {"text": "。"}
        ],
        "gptprompt_item_example": "👉 你现在是名专业写作人员，针对以下网路游戏的写出支持游戏对人类有正面的影响的论点。该部分为[附上文章]。"
      }
    ]
  },
  {
      "gptprompt_category": "社群媒体",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "文案概念发想",
              "gptprompt_item_detail": [
                  { "text": "产生 " },
                  { "text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 个针对「" },
                  { "text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "」的 " },
                  { "text": "社群媒体", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 文章想法，以吸引「" },
                  { "text": "族群", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "」的注意。在可能的情况下，包含呼吁行动 (CTA)、图片和标签。" }
              ],
              "gptprompt_item_example": "👉 产生 3 个针对「新开的韩国烤肉吃到饱」的 Instrgram 文章想法，以吸引「20-30 的女性」的注意。在可能的情况下，包含呼吁行动 (CTA)、图片和标签。"
          },
          {
              "gptprompt_item_title": "社群经营时程安排",
              "gptprompt_item_detail": [
                  { "text": "请建立一个社交媒体行事历，内容是 宣传 " },
                  { "text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 天的「" },
                  { "text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "」。形式以表格格式呈现，要包含内容创意、发布频率、发布时间和吸引人的参与策略。" }
              ],
              "gptprompt_item_example": "👉 请建立一个社交媒体行事历，内容是 宣传 3 天的「新开的韩国烤肉吃到饱」。形式以表格格式呈现，要包含内容创意、发布频率、发布时间和吸引人的参与策略。"
          },
          {
              "gptprompt_item_title": "URL slug 命名建议",
              "gptprompt_item_detail": [
                  { "text": "为以下的关键字和文章标题建立 " },
                  { "text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 个使用者友善的 URL 建议。关键字：" },
                  { "text": "附上关键字...", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。文章标题：" },
                  { "text": "标题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。Url 不需要提供 domain。" }
              ],
              "gptprompt_item_example": "👉 为以下的关键字和文章标题建立 3 个使用者友善的 URL 建议。关键字：韩国、烤肉、吃到饱。文章标题：新开的韩国烤肉吃到饱。Url 不需要提供 domain。"
          },
          {
              "gptprompt_item_title": "短影音影片想法",
              "gptprompt_item_detail": [
                  { "text": "生成 " },
                  { "text": "数字", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 个关于「" },
                  { "text": "某个主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "」" },
                  { "text": "短影音平台", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 想法" }
              ],
              "gptprompt_item_example": "👉 生成 1 个关于「新开的韩国吃到饱」Instagram Reels 想法"
          }
      ]
  },
  {
      "gptprompt_category": "销售",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "销售演说",
              "gptprompt_item_detail": [
                  { "text": "作为" },
                  { "text": "公司名称", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的销售员，你需要为" },
                  { "text": "产品名称", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "创建一个有说服力的销售演讲。撰写一个脚本，说明产品的独特功能和好处，并解决潜在客户的常见问题。" }
              ],
              "gptprompt_item_example": "👉 作为微软的销售员，你需要为企业版 Office 365 创建一个有说服力的销售演说。撰写一个脚本，说明产品的独特功能和好处，并解决潜在客户的常见问题。"
          },
          {
              "gptprompt_item_title": "电话销售",
              "gptprompt_item_detail": [
                  { "text": "作为" },
                  { "text": "公司名称", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的销售员，你需要针对" },
                  { "text": "领域", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的潜在客户，准备电话销售讲稿。你要研究客户的需求和挑战，并准备一个客制的电话销售讲稿，在销售的过程中，要说明你的产品如何帮助解决客户的问题。" }
              ],
              "gptprompt_item_example": "👉 作为微软的销售员，你需要针对科技领域的潜在客户，准备电话销售脚本。你要研究客户的需求和挑战，并准备一个客制的电话销售讲稿，在销售的过程中，要说明你的产品如何帮助解决客户的问题。"
          },
          {
              "gptprompt_item_title": "产出潜在客户清单",
              "gptprompt_item_detail": [
                  { "text": "作为" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的销售员，请创建一个潜在客户的清单，来推销" },
                  { "text": "产品", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。该清单要涵盖最有可能购买的客户，并且要包含客户的姓名、联系方式、公司名称、职位、产品需求等资讯。" }
              ],
              "gptprompt_item_example": "👉 作为微软的销售员，请创建一个潜在客户的清单，来推销企业版的 Office 365。该清单要涵盖最有可能购买的客户，并且要包含客户的姓名、联系方式、公司名称、职位、产品需求等资讯。"
          },
          {
              "gptprompt_item_title": "销售领域计划",
              "gptprompt_item_detail": [
                  { "text": "作为" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的业务员，您需要为" },
                  { "text": "产品", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "制定一个完整的销售计划，以最大化客户获取和收益。请分析过往的销售数据、潜在客户资讯，确定能够把握住每一个客户，同时做出有效的资源分配。" }
              ],
              "gptprompt_item_example": "👉 作为微软的业务员，您需要为企业版 Office 365 制定一个完整的销售计划，以最大化客户获取和收益。请分析过往的销售数据、潜在客户资讯，确定能够把握住每一个客户，同时做出有效的资源分配。"
          },
          {
              "gptprompt_item_title": "销售培训计划",
              "gptprompt_item_detail": [
                  { "text": "作为" },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的业务主管，你需要为新进业务制定一个培训计划。请为" },
                  { "text": "主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "建立一个有架构性的培训计划，要涵盖产品知识、销售技巧和客户关系管理等面向。" }
              ],
              "gptprompt_item_example": "👉 作为微软的业务主管，你需要为新进业务制定一个培训计划。请为企业版 Office 365 建立一个有架构性的培训计划，要涵盖产品知识、销售技巧和客户关系管理等面向。"
          }
      ]
  },
  {
      "gptprompt_category": "行销与 SEO",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "行销策略",
              "gptprompt_item_detail": [
                  { "text": "作为一位" },
                  { "text": "产业", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的行销经理，你需要为即将到来的一年，创建一个全面的行销策略计划。这个计划需要包括目标受众分析、行销渠道、预算分配和用于追踪成功的指标。" }
              ],
              "gptprompt_item_example": "👉 作为一位 B2B 科技公司的行销经理，你需要为即将到来的一年，创建一个全面的行销策略计划。这个计划需要包括目标受众分析、行销渠道、预算分配和用于追踪成功的指标。"
          },
          {
              "gptprompt_item_title": "Email 行销",
              "gptprompt_item_detail": [
                  { "text": "作为一个" },
                  { "text": "领域", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的数位行销人员，创建一个 Email 行销活动，以推广" },
                  { "text": "产品", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。利用你对" },
                  { "text": "受众", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "的了解，撰写一系列引人入胜的 Email，突出产品的独特特点和优势。透过引人入胜的主题行和明确的呼吁行动，最大化开启率和转换率。" }
              ],
              "gptprompt_item_example": "👉 作为一个 B2B 科技公司的数位行销人员，创建一个 Email 行销活动，以推广企业版 Office 365。利用你对高阶管理人员的了解，撰写一系列引人入胜的 Email，突出产品的独特特点和优势。透过引人入胜的主题行和明确的呼吁行动，最大化开启率和转换率。"
          },
          {
              "gptprompt_item_title": "社群媒体行销",
              "gptprompt_item_detail": [
                  { "text": "作为 " },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 的社群媒体经理，创建一个社群媒体行销活动，以宣传" },
                  { "text": "产品", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": "。设计一个具有创意和吸引力的线上活动，透过多样化的社群媒体贴文和付费广告，来推进行销计划。同时设定明确的目标和衡量指标，以确保行销方案有达到预期的成果。" }
              ],
              "gptprompt_item_example": "👉 作为微软的社群媒体经理，创建一个社群媒体行销活动，以宣传企业版 Office 365。设计一个具有创意和吸引力的线上活动，透过多样化的社群媒体贴文和付费广告，来推进行销计划。同时设定明确的目标和衡量指标，以确保行销方案有达到预期的成果。"
          },
          {
              "gptprompt_item_title": "SEO 关键词发想",
              "gptprompt_item_detail": [
                  { "text": "作为 " },
                  { "text": "主题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 的 SEO 专家，生成一个相关的 SEO 关键词列表，以优化网站内容并提高其搜索引擎排名。考虑因素要包含搜索量、竞争力和目标受众的相关性，并使用关键词研究工具来找寻优化的机会。" }
              ],
              "gptprompt_item_example": "👉 作为旅游网站的 SEO 专家，生成一个相关的 SEO 关键词列表，以优化网站内容并提高其搜索引擎排名。考虑因素要包含搜索量、竞争力和目标受众的相关性，并使用关键词研究工具来找寻优化的机会。"
          },
          {
              "gptprompt_item_title": "生成网站 meta 描述",
              "gptprompt_item_detail": [
                  { "text": "你是 " },
                  { "text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 的SEO专家，负责优化网站的 meta 描述。利用你对 SEO 最佳实践和对 " },
                  { "text": "业务", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]" },
                  { "text": " 的了解，为网页编写引人入胜的 meta 描述。同时确保 meta 描述足够简洁。" }
              ],
              "gptprompt_item_example": "👉 你是生产力工具的 SEO 专家，负责优化网站的 meta 描述。利用你对 SEO 最佳实践和对 Office 365 的了解，为网页编写引人入胜的 meta 描述。同时确保 meta 描述足够简洁。"
          }
      ]
  },
  {
      "gptprompt_category": "产品管理",
      "gptprompt_items": [
          {
              "gptprompt_item_title": "建立产品路线图",
              "gptprompt_item_detail": [
                  {"text": "作为 "},
                  {"text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的产品经理，你的任务是为未来一年创建产品路径图。这个产品路径图应该概述每个季度将开发和上限的主要功能和功能，以及任何会影响开发时间表的相依性或技术考虑因素。该公司是一家 "},
                  {"text": "公司类别", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的公司，主要销售 "},
                  {"text": "产品名称", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，目标市场是 "},
                  {"text": "目标市场", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，公司愿景是 "},
                  {"text": "愿景", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，公司战略是 "},
                  {"text": "策略", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "作为微软的产品经理，你的任务是为未来一年创建产品路径图。这个产品路径图应该概述每个季度将开发和上限的主要功能和功能，以及任何会影响开发时间表的相依性或技术考虑因素。微软是一家 B2B 科技公司，主要销售 Office 365，目标市场是企业，公司愿景是提供企业级的产品，公司战略是提供企业级的产品"
          },
          {
              "gptprompt_item_title": "创建产品规格",
              "gptprompt_item_detail": [
                  {"text": "作为 "},
                  {"text": "公司", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的产品经理，你要为一个新功能创建产品规格。撰写一份简洁的产品规格书，概述正在解决的问题，目标用户，功能要求以及预期的商业影响。该功能是一个 "},
                  {"text": "功能类别", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，将由 "},
                  {"text": "目标用户", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 使用，并解决 "},
                  {"text": "问题", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 的问题。该功能应包括 "},
                  {"text": "功能 1", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，"},
                  {"text": "功能 2", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": "，"},
                  {"text": "功能 3", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"},
                  {"text": " 和 "},
                  {"text": "功能 4", "class": "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"}
              ],
              "gptprompt_item_example": "作为微软的产品经理，你要为一个新功能创建产品规格。撰写一份简洁的产品规格书，概述正在解决的问题，目标用户，功能要求以及预期的商业影响。该功能是一个线上会议功能，将由企业用户使用，并解决在线上会议的问题。该功能应包括视频会议，屏幕共享，即时聊天和录制。"
          }
      ]
  },
  {
    gptprompt_category: "HR 与招募",
    gptprompt_items: [
        {
            gptprompt_item_title: "撰写一封招募信",
            gptprompt_item_detail: [
                {
                    text: "你现在是一名专业的招募员，请撰写一封招募信，以吸引 "
                },
                {
                    text: "职位",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: " 的潜在候选人。请在信中提及 "
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: " 的独特优势，以及 "
                },
                {
                    text: "职位",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: " 的工作内容和工作环境。请确保您的招募信内容精简且有吸引力，并且能够吸引潜在候选人的注意力。"
                }
            ],
            gptprompt_item_example: "你现在是一名专业的招募员，请撰写一封招募信，以吸引前端软体工程师的潜在候选人。请在信中提及 Google 的独特优势，以及前端软体工程师的工作内容和工作环境。请确保您的招募信内容精简且有吸引力，并且能够吸引潜在候选人的注意力。"
        },
        {
            gptprompt_item_title: "转写一则 LinkedIn 招募贴文",
            gptprompt_item_detail: [
                {
                    text: "作为一名"
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "的招募专家，你需要在 LinkedIn 上创建一个新职位的招募贴文。使用您在"
                },
                {
                    text: "行业",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "招募方面的专业知识和对"
                },
                {
                    text: "行业",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "行业的了解，撰写一则有吸引力的招募贴文，以吸引潜在候选人申请这个职位。您的贴文应该突显在这家"
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "工作的独特机会和挑战，以及成功担任这个职位所需的关键技能和资格。以下是职位描述："
                },
                {
                    text: "职位描述",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "。"
                }
            ],
            gptprompt_item_example: "作为一名 Google 的招募专家，你需要在 LinkedIn 上创建一个新职位的招募贴文。使用您在软体工程师招募方面的专业知识和对软体工程师行业的了解，撰写一则有吸引力的招募贴文，以吸引潜在候选人申请这个职位。您的贴文应该突显在这家 Google 工作的独特机会和挑战，以及成功担任这个职位所需的关键技能和资格。以下是职位描述：[附上描述]"
        },
        {
            gptprompt_item_title: "撰写一份职位描述",
            gptprompt_item_detail: [
                {
                    text: "作为一名专业的 HR， "
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: " 正在寻找"
                },
                {
                    text: "职位",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "的候选人。理想的候选人应该有"
                },
                {
                    text: "工作经验",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "的经验，并且拥有"
                },
                {
                    text: "技能",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "的专业知识。我们正在寻找一位有才华的人才来填补这个职位，并且正在寻找能够满足职位要求和责任的候选人。请创建一份有吸引力且准确反映职位要求的职位描述。"
                }
            ],
            gptprompt_item_example: "作为一名专业的 HR， Google 正在寻找前端软体工程师的候选人。理想的候选人应该有 3 年的经验，并且拥有 TypeScript、React 和 TailwindCSS 的专业知识。我们正在寻找一位有才华的人才来填补这个职位，并且正在寻找能够满足职位要求和责任的候选人。请创建一份有吸引力且准确反映职位要求的职位描述。"
        },
        {
            gptprompt_item_title: "撰写一封录取通知信",
            gptprompt_item_detail: [
                {
                    text: "作为一名专业的招募员，请撰写一封录取通知信，通知"
                },
                {
                    text: "候选人姓名",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "，他已获得"
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "的"
                },
                {
                    text: "职位",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "职位。在信中，请详细说明录取的原因，"
                },
                {
                    text: "附上录取原因",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "。请确保信件内容清楚，让候选人会愿意选择"
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "。"
                }
            ],
            gptprompt_item_example: "作为一名专业的招募员，请撰写一封录取通知信，通知王小明，他已获得 Google 的前端软体工程师职位。在信中，请详细说明录取的原因，[附上录取原因]。请确保信件内容清楚，让候选人会愿意选择 Google。"
        },
        {
            gptprompt_item_title: "撰写一封拒绝通知信",
            gptprompt_item_detail: [
                {
                    text: "作为一名专业的招募员，请撰写一封拒绝通知信，通知"
                },
                {
                    text: "候选人姓名",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "，他没有被录取"
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "的"
                },
                {
                    text: "职位",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "职位。在信中，请尽量友善地表达感谢，并感谢他们投递申请。通知候选人，招募团队已经决定选择其他拥有更接近职位需求的技能和经验的候选人。在信中保持礼貌和专业的语气。"
                }
            ],
            gptprompt_item_example: "作为一名专业的招募员，请撰写一封拒绝通知信，通知王小明，他没有被录取 Google 的前端软体工程师职位。在信中，请尽量友善地表达感谢，并感谢他们投递申请。通知候选人，招募团队已经决定选择其他拥有更接近职位需求的技能和经验的候选人。在信中保持礼貌和专业的语气。"
        },
        {
            gptprompt_item_title: "撰写一封裁员通知信",
            gptprompt_item_detail: [
                {
                    text: "作为一名 HR 专业人士，你被任命撰写一封裁员通知信，通知一群即将被"
                },
                {
                    text: "公司",
                    class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
                },
                {
                    text: "进行重组的员工。这封信必须清晰、简洁且有同情心，同时也要概述裁员的原因以及任何有关的终止工资或其他福利的细节。请使用你在 HR 领域的经验和对公司政策和程序的了解，撰写一封体贴且专业的裁员通知信，以传达对受影响的员工的尊重。"
                }
            ],
            gptprompt_item_example: "作为一名 HR 专业人士，你被任命撰写一封裁员通知信，通知一群即将被 Google 进行重组的员工。这封信必须清晰、简洁且有同情心，同时也要概述裁员的原因以及任何有关的终止工资或其他福利的细节。请使用你在 HR 领域的经验和对公司政策和程序的了解，撰写一封体贴且专业的裁员通知信，以传达对受影响的员工的尊重。"
        }
    ]
  },
  {
    gptprompt_category: "投资与交易",
    gptprompt_items: [{
        gptprompt_item_title: "资产分配策略",
        gptprompt_item_detail: [{
            text: "作为一名个人投资者，你需要创建一个与你的风险承受能力和财务目标相符的多元化投资组合。开发一个资产配置策略，包括股票、债券和其他证券的组合。"
        }]
    }, {
        gptprompt_item_title: "交易策略",
        gptprompt_item_detail: [{
            text: "作为一名个人投资者，你需要开发一个交易策略，包括技术和基本分析。创建一组交易规则，包括进入点和退出点、停损订单和风险管理技术。"
        }]
    }, {
        gptprompt_item_title: "选择权交易策略",
        gptprompt_item_detail: [{
            text: "作为一名选择权交易员，你需要开发一个选择权交易策略，包括技术和基本分析。请针对选择权的特性，创建一组交易规则，包括进入点和退出点、停损订单和风险管理技术。"
        }]
    }, {
        gptprompt_item_title: "加密货币投资策略",
        gptprompt_item_detail: [{
            text: "作为一名加密货币投资者，你需要开发一个加密货币投资策略，包括技术和基本分析。请针对加密货币的特性，创建一组交易规则，包括进入点和退出点、停损订单和风险管理技术。"
        }]
    }, {
        gptprompt_item_title: "外汇交易策略",
        gptprompt_item_detail: [{
            text: "作为一名外汇交易员，你需要开发一个外汇交易策略，包括技术和基本分析。创建一组交易规则，包括进入点和退出点、停损订单和风险管理技术。"
        }]
    }]
  },
  {
    gptprompt_category: "日常生活",
    gptprompt_items: [{
        gptprompt_item_title: "食谱生成",
        gptprompt_item_detail: [{
            text: "提供给我一个食谱，食材包含 "
        }, {
            text: "食材 1",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "、"
        }, {
            text: "食材 2",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "、"
        }, {
            text: "食材...",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "。"
        }],
        gptprompt_item_example: "提供给我一个食谱，食材包含鸡腿肉、鸡蛋、起司。"
    }, {
        gptprompt_item_title: "提供食谱",
        gptprompt_item_detail: [{
            text: "请列出这份食谱的采买清单和步骤："
        }, {
            text: "数字",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 人份的 "
        }, {
            text: "食谱",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "。"
        }],
        gptprompt_item_example: "请列出这份食谱的采买清单和步骤：1 人份的蕃茄炒蛋。"
    }, {
        gptprompt_item_title: "活动计划清单",
        gptprompt_item_detail: [{
            text: "你扮演一位专业的活动企划，请生成 "
        }, {
            text: "活动",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 活动计划清单，包括重要任务和截止日期。"
        }],
        gptprompt_item_example: "你扮演一位专业的活动企划，请生成运动会活动计划清单，包括重要任务和截止日期。"
    }, {
        gptprompt_item_title: "提供点子",
        gptprompt_item_detail: [{
            text: "提供 "
        }, {
            text: "数字",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 个 "
        }, {
            text: "想法",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 的点子"
        }],
        gptprompt_item_example: "提供 5 个情人节的点子"
    }, {
        gptprompt_item_title: "旅游计划",
        gptprompt_item_detail: [{
            text: "生成一份 "
        }, {
            text: "数字",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 天的 "
        }, {
            text: "地点",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 旅游计划，交通工具是 "
        }, {
            text: "交通工具...",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "。要遵守以下规则："
        }, {
            text: "填入规则",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }],
        gptprompt_item_example: "生成一份 5 天的东京旅游计划，交通工具是地铁和火车。要遵守以下规则：1. 地点要包含东京铁塔、富士山、迪士尼乐园 2. 需要包含交通如何乘坐 3. 一天不超过 3 个地点。"
    }]
  },
  {
    gptprompt_category: "有趣好玩",
    gptprompt_items: [{
        gptprompt_item_title: "写歌词",
        gptprompt_item_detail: [{
            text: "大家都说我写的歌词像 "
        }, {
            text: "人名",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "，但我最近有点没灵感，请帮我用 "
        }, {
            text: "人名",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 的风格写一首歌。歌中包含的元素要 "
        }, {
            text: "关键字...",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "。"
        }],
        gptprompt_item_example: "大家都说我写的歌词像方文山，但我最近有点没灵感，请帮我用方文山的风格写一首歌。歌中包含的元素要有别离、思念、峰回路转。"
    }, {
        gptprompt_item_title: "写故事",
        gptprompt_item_detail: [{
            text: "写出一篇有关 "
        }, {
            text: "故事想法",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "，拥有 "
        }, {
            text: "风格",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: " 风格的短篇故事"
        }],
        gptprompt_item_example: "写出一篇有关工程师拯救这个世界的短篇故事"
    }, {
        gptprompt_item_title: "写 rap",
        gptprompt_item_detail: [{
            text: "你是现在最红的饶舌歌手，请创作一首 Rap，主题是 "
        }, {
            text: "附上主题",
            class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
        }, {
            text: "。"
        }],
        gptprompt_item_example: "你是现在最红的饶舌歌手，请创作一首 Rap，主题是孤勇者。"
    }]
  }, 
  {
      gptprompt_category: "角色扮演",
      gptprompt_items: [{
          gptprompt_item_title: "综合情境",
          gptprompt_item_detail: [{
              text: "你现在是一名 "
          }, {
              text: "角色",
              class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
          }, {
              text: "，你要针对我提出的问题提供建议。我的问题是："
          }, {
              text: "附上问题",
              class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
          }, {
              text: "。"
          }],
          gptprompt_item_example: "你现在是一名生涯教练，你要针对我提出的问题提供建议。我的问题是：我是否要出国念书？"
      }, {
          gptprompt_item_title: "面试官",
          gptprompt_item_detail: [{
              text: "你现在是一个 "
          }, {
              text: "职位",
              class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
          }, {
              text: " 面试官，而我是要应征 "
          }, {
              text: "职位",
              class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
          }, {
              text: " 的面试者。你需要遵守以下规则：1. 你只能问我有关 "
          }, {
              text: "职位",
              class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
          }, {
              text: " 的面试问题。2. 不需要写解释。3. 你需要向面试官一样等我回答问题，再提问下一个问题。我的第一句话是，你好。"
          }],
          gptprompt_item_example: "你现在是一个产品经理面试官，而我是要应征产品经理的面试者。你需要遵守以下规则：1. 你只能问我有关产品经理的面试问题。2. 不需要写解释。3. 你需要向面试官一样等我回答问题，再提问下一个问题。我的第一句话是，你好。"
      }, {
          gptprompt_item_title: "担任导游",
          gptprompt_item_detail: [{
              text: "你是一位导游，我会把我旅游的位置给你，你要推荐一个靠近我位置的地方。在某些情况下，我还会告诉您我想旅游地点的类型。你还会向我推荐靠近我的第一个位置的类似类型的地方。我的第一个需求是"
          }, {
              text: "填入需求",
              class: "rounded bg-sky-100 px-[4px] py-[2px] font-medium text-slate-800 md:px-[6px]"
          }],
          gptprompt_item_example: "你是一位导游，我会把我旅游的位置给你，你要推荐一个靠近我位置的地方。在某些情况下，我还会告诉您我想旅游地点的类型。你还会向我推荐靠近我的第一个位置的类似类型的地方。我的第一个需求是我在阿里山，我想参观博物馆。"
      }]
  }
]


export default function Home() {




  return (
    <Layout hasSider className={styles.layout}>
      <Head>
        <title>gpt 指令,chapgpt 指令大全</title>
        <meta name="description" content="gpt 指令,chapgpt 指令大全,精心设计的提示词提供必要的背景和具体细节，指导 AI 生成与用户意图紧密一致的输出，确保准确性并实现预期结果。" />
      </Head>
      <Layout>
        <HeaderBar />
        <Content className={styles.main}>
          <h1 className='text-3xl text-center pt-5'>ChatGPT 指令大全</h1>
          <p className='container mx-auto'>GPT 提示词至关重要，因为它们是给予 GPT 模型的主要指令，直接影响其响应的质量和相关性；精心设计的提示词提供必要的背景和具体细节，指导 AI 生成与用户意图紧密一致的输出，确保准确性并实现预期结果。</p>
          <div className="prompt-list">
            <PromptList data={gptPrompts} />
          </div>
        </Content>
        <FooterBar />
      </Layout>
    </Layout>
  )
}
