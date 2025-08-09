import { eventData } from '@/mockData/eventData';

export function EventDetails() {
  return (
    <div className="relative bg-amber-50 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-[url('https://lf-code-agent.coze.cn/obj/x-ai-cn/attachment/458929709261353/微信图片_2025-08-09_110126_192_20250809134212.jpg')] bg-cover bg-center opacity-10"></div>
      
      {/* 主要内容 */}
      <div className="relative container mx-auto px-6 py-12 md:py-20">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-amber-900 mb-4 tracking-wide">
            清风入画
          </h1>
          <p className="text-xl md:text-2xl text-amber-800 font-serif">
            丄方画扇雅集
          </p>
        </div>
        
        {/* 内容区域 */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* 左侧文字内容 */}
          <div className="w-full md:w-1/2 text-amber-900">
            {/* 活动时间 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【活动时间】</h2>
              <p className="text-2xl md:text-3xl font-bold mt-3 mb-1">{eventData.date}</p>
              <p className="text-base md:text-lg">{eventData.time}</p>
            </div>
            
            {/* 活动内容 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【活动内容】</h2>
              <ul className="list-disc list-inside space-y-2 pl-2">
                {eventData.content.map((item, index) => (
                  <li key={index} className="text-base md:text-lg">{item}</li>
                ))}
              </ul>
            </div>
            
            {/* 主理人 */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【主理人】</h2>
              <p className="text-lg font-semibold mb-1">{eventData.host.name}</p>
              <ul className="list-disc list-inside space-y-1 pl-2 text-sm md:text-base">
                {eventData.host.titles.map((title, index) => (
                  <li key={index}>{title}</li>
                ))}
              </ul>
            </div>
            
            {/* 活动地址 */}
            <div>
              <h2 className="text-xl font-bold mb-2 border-b border-amber-300 pb-1">【活动地址】</h2>
              <p className="text-base md:text-lg">{eventData.location.address}</p>
              <p className="text-base md:text-lg">{eventData.location.venue}</p>
            </div>
          </div>
          
          {/* 右侧扇面图片 */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-white shadow-lg flex items-center justify-center p-4 border-2 border-amber-200">
                <img 
                  src="https://lf-code-agent.coze.cn/obj/x-ai-cn/259035053570/image/region_images/supplies_images/FanPaintingEventPage/1.jpeg" 
                  alt="扇面画" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

            </div>
          </div>
        </div>
        
        {/* 底部信息 */}
        <div className="mt-16 bg-amber-900 text-white p-4 rounded-md">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-center md:text-left mb-2 md:mb-0">主办单位：{eventData.organizer}</p>
            <div className="text-center md:text-right">
              <p className="text-sm mb-1">咨询热线</p>
              <p className="text-xl font-bold">{eventData.contact.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}