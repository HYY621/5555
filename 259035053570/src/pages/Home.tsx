import React from 'react';

// 模拟数据
const eventData = {
  title: "清风入画",
  subtitle: "上方画扇雅集",
  date: "2025.8.15",
  time: "周五晚上 19:00-21:00",
  content: [
    "国画基础:笔墨纸砚使用技巧", 
    "扇面构图:留白与意境营造",
    "创作实践:从临摹到独立创作",
    "专属礼物:带走亲手绘制的团扇"
  ],
  host: {
    name: "尹科伟",
    titles: [
      "浙江知美画院理事",
      "绍兴市美术家协会理事", 
      "绍兴市越城区美术家协会副主席兼秘书长"
    ]
  },
  location: "浙江省绍兴市越城区上大路401-407",
  organizer: "上方宫延楼中医馆",
  contact: "0575 8516 7030",
  fanImageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/259035053570/image/region_images/supplies_images/FanPaintingEventPage/1.jpeg"
};

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 p-8 md:p-16 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-[url('https://picsum.photos/id/152/1200/800')] bg-cover bg-center opacity-5 pointer-events-none"></div>
      
      {/* 标题区域 */}
      <div className="text-center mb-12 relative z-10">
        <h1 className="text-[clamp(3rem,10vw,6rem)] font-bold text-amber-900 mb-4 tracking-wide">
          {eventData.title}
        </h1>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-amber-800 font-serif">
          {eventData.subtitle}
        </h2>
      </div>
      
      {/* 主要内容区域 */}
      <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
        {/* 左侧文字信息 */}
        <div className="w-full md:w-1/2 text-amber-900">
          {/* 活动时间 */}  
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【活动时间】</h3>
            <p className="text-3xl font-bold my-2">{eventData.date}</p>
            <p className="text-lg">{eventData.time}</p>
          </div>
5<br/>
          {/* 活动内容 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【活动内容】</h3>
            <ul className="list-disc list-inside space-y-2 pl-4"> 
              {eventData.content.map((item, index) => (
                <li key={index} className="text-lg">{item}</li>
              ))}
            </ul> 
          </div>
          
          {/* 主理人 */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【主理人】</h3>
            <p className="text-xl font-bold mb-1">{eventData.host.name}</p>
            <ul className="list-disc list-inside space-y-1 pl-4">
              {eventData.host.titles.map((title, index) => (
                <li key={index}>{title}</li> 
              ))}
            </ul>
          </div>
          
          {/* 活动地址 */}
          <div>
            <h3 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【活动地址】</h3>
            <p className="text-lg">{eventData.location}</p>
            <p className="text-lg">{eventData.organizer}</p>
          </div>
        </div>
        
        {/* 右侧扇面图片 */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-[clamp(280px,80vw,500px)] h-[clamp(280px,80vw,500px)]">
            <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-amber-200 shadow-xl transform rotate-3 transition-transform hover:rotate-0 duration-500">
              <img 
                src={eventData.fanImageUrl} 
                alt="扇面画" 
                alt="扇面画" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* 扇柄装饰 */}
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-4 h-24 bg-amber-700 rounded-b-md shadow-md"></div>
          </div> 
        </div>
      </div>
      
      {/* 底部信息栏 */}
      <div className="mt-16 bg-amber-900 text-white py-6 px-8 rounded-lg shadow-lg relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center"> 
          <p className="text-lg md:text-xl mb-4 md:mb-0">主办单位：{eventData.organizer}</p>
          <div className="text-right">
            <p className="text-lg">咨询热线</p>
            <p className="text-2xl font-bold">{eventData.contact}</p>
          </div>
        </div>
      </div>
    </div>
  );
}