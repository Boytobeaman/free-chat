import React, { useState } from 'react';
import { Button } from 'antd';
import { CheckOutlined } from '@ant-design/icons';

const PromptCard = ({ title, detail, example }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    // Implement copy logic here
    const textToCopy = example || detail?.map((i:object) => i.text).join("")
    navigator.clipboard.writeText(textToCopy)
    .then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    })
    .catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  return (
    <div className="flex w-full flex-col rounded-xl border border-slate-200 bg-white shadow md:w-[48%] lg:w-[32%]">
      <div className="relative flex justify-end">
        <Button
          type="primary"
          className={`relative cursor-pointer rounded-bl-xl rounded-tr-xl bg-orange-500 px-8 py-2 font-semibold text-white shadow-sm transition hover:bg-orange-600`}
          onClick={handleCopy}
        >
          {copied ? (
            <span className="flex items-center">
              <CheckOutlined className="mr-1" />
              已复制
            </span>
          ) : (
            '复制'
          )}
        </Button>
      </div>
      
      <div className="flex h-full flex-col justify-between p-5">
        <h5 className="mb-2 text-lg font-bold tracking-tight text-slate-900 md:text-xl">
          {title}
        </h5>
        
        <div className="flex-grow">
          <p className="mb-2 font-normal leading-8 text-slate-800 md:mb-4">
            {detail?.map((item, index) => (
              <span
                key={index}
                className={item.class || ''}
              >
                {item.text}
              </span>
            ))}
          </p>
        </div>
        {
          example && (
            <div>
              <p className="text-sm text-slate-600">
                👉 {example}
              </p>
            </div>
          )
        }
        
      </div>
    </div>
  );
};

const PromptCategory = ({ category, items, showPromptCategory }) => {
  return (
    <div className={`mb-10 flex flex-col items-center ${(showPromptCategory===category || showPromptCategory ==="all") ? "" : "hidden"}`}>
      <div className="mb-5 border-b-2 border-[#4aa181] px-10 pb-3 text-lg md:mb-10">
        {category}
      </div>
      
      <div className="flex w-full flex-wrap justify-start gap-x-4 gap-y-8">
        {items.map((item, index) => (
          <PromptCard
            key={index}
            title={item.gptprompt_item_title}
            detail={item.gptprompt_item_detail}
            example={item.gptprompt_item_example}
          />
        ))}
      </div>
    </div>
  );
};

const PromptList = ({ data }) => {

  const [showPromptCategory, setShowPromptCategory] = useState(data?.[0]?.gptprompt_category || "all");

  return (
    <div>
      <div className="container flex flex-wrap gap-5 mx-auto px-4 py-10">
        <Button key={"all"} shape="round" onClick={() => setShowPromptCategory("all")} size="large" type={showPromptCategory === "all" ? "primary" : "defalut"}>全部</Button>
        {data.map((category, index) => (
          <Button key={index} shape="round" size="large" onClick={() => setShowPromptCategory(category.gptprompt_category)} type={showPromptCategory===category.gptprompt_category ? "primary" : "defalut"}>{category.gptprompt_category}</Button>
        ))}
      </div>
      <div className="container mx-auto px-4">
        {data.map((category, index) => (
          <PromptCategory
            key={index}
            showPromptCategory={showPromptCategory}
            category={category.gptprompt_category}
            items={category.gptprompt_items}
          />
        ))}
      </div>
    </div>
    
  );
};

export default PromptList;
