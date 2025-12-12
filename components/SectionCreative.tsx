import React, { useState } from 'react';
import SectionTitle from './ui/SectionTitle';
import { Image, Video, ShoppingBag, Gamepad2, Landmark, CheckCircle2, Settings, Sparkles, Play, Layers } from 'lucide-react';

const SectionCreative: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ecommerce' | 'gaming' | 'finance'>('ecommerce');

  const tabs = [
    { id: 'ecommerce', label: 'E-Commerce', icon: <ShoppingBag size={16} /> },
    { id: 'gaming', label: 'Gaming', icon: <Gamepad2 size={16} /> },
    { id: 'finance', label: 'Finance', icon: <Landmark size={16} /> },
  ];

  const industryData = {
    ecommerce: [
      {
        title: "场景一：商品图 → 广告图 / 视频",
        points: [
          "商品图生成多版广告图",
          "图生视频快速生成产品演示",
          "主图 / 卖点图模板化批量出稿",
          "多平台尺寸自动适配与排版"
        ]
      },
      {
        title: "场景二：生活化使用场景扩展",
        points: [
          "自动生成厨房 / 客厅 / 办公 / 户外等人物场景图",
          "功能场景展示图，一图呈现卖点与场景",
          "动画风 / 巨物 / 装修设计图，打造差异化主视觉"
        ],
        extraTags: ["客厅场景", "庭院场景", "卧室场景"]
      },
      {
        title: "场景三：轮播视频多平台适配",
        points: [
          "一键适配不同平台、不同广告位尺寸",
          "自动调整版式布局，完整保留核心商品信息与卖点",
          "适用于测试创意与快速上量"
        ]
      },
      {
        title: "场景四：固定模式视频批量产出",
        points: [
          "拆解高表现视频结构，沉淀标准模板",
          "固定开头 / 展示 / 收尾结构，批量替换产品与脚本",
          "模板 + AI 混剪支撑周度百条级视频生产"
        ]
      },
      {
        title: "场景五：定制化",
        points: [
          "场景定制/创意内容/功能展示",
          "场景营销+产品使用"
        ]
      }
    ],
    gaming: [
      {
        title: "场景一：画风与角色探索",
        points: [
          "AI 生图生成多套画风参考",
          "批量输出角色 / 场景 / 敌人形象方案",
          "氛围图与概念图支持世界观与美术方向确定"
        ]
      },
      {
        title: "场景二：美术资源 → 多平台广告图",
        points: [
          "立绘 / 场景一键多尺寸适配全渠道",
          "广告图模板统一标题、卖点与角色布局",
          "按渠道规范输出素材，缩短设计与提审周期"
        ]
      },
      {
        title: "场景三：多语种多音色口播",
        points: [
          "快速适配多语种，本地化版本批量生成",
          "为不同角色定制专属音色，让人物设定在各市场更鲜明、更统一"
        ]
      },
      {
        title: "场景四：定制剧情短视频",
        points: [
          "基于脚本与美术资源制作 AI 品牌短片",
          "影视级虚拟制片，支持多风格 CG 内容"
        ]
      }
    ],
    finance: [
      {
        title: "场景一：金额 / 利率卖点海报",
        points: [
          "利益点模板海报，金额 / 利率 / 期限模块化呈现",
          "批量生成多版海报，适配不同渠道人群",
          "风险提示区域独立配置，灵活调整文案"
        ]
      },
      {
        title: "场景二：App 功能与使用场景展示",
        points: [
          "功能场景展示图，可视化“在哪用 / 解决什么问题”",
          "工具 App 界面效果图，突出关键功能路径",
          "动画风功能说明素材，增强理解与信任感"
        ]
      },
      {
        title: "场景三：流程讲解视频",
        points: [
          "针对单一流程 / 功能的结构化讲解短片",
          "说明视频模板化结构，批量替换产品与流程节点",
          "统一流程视频产线，覆盖多产品线说明需求"
        ]
      },
      {
        title: "场景四：人物 + 元素制图模板",
        points: [
          "统一版式整合人物、产品与关键信息，一次搭好素材骨架",
          "批量替换人物形象、品牌元素、金额与文案，高效生成多版本素材"
        ]
      }
    ]
  };

  return (
    <section className="py-32 bg-[#020617] relative overflow-hidden">
       {/* Background Grid & Light */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="AI 创意工坊 Creative Studio"
          subtitle="全链路 AIGC 内容生产引擎，针对不同行业场景提供标准化、规模化的创意素材解决方案。"
        />

        {/* Industry Solutions Tabs */}
        <div className="flex flex-col items-center mb-16">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
                <div className="bg-slate-900/80 backdrop-blur-md p-1.5 rounded-full border border-white/10 flex gap-1">
                    {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                        activeTab === tab.id
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                    ))}
                </div>
            </div>

            {/* Content Showcase for Industries */}
            <div className="w-full bg-[#0f172a]/50 backdrop-blur-xl rounded-[2.5rem] border border-white/5 p-1 relative group">
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-[2.5rem] pointer-events-none"></div>
                
                <div className="bg-[#0B1120] rounded-[2.3rem] p-8 md:p-12 min-h-[400px] relative overflow-hidden">
                    
                    <div className="animate-fadeIn grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {industryData[activeTab].map((scene, index) => (
                            <div key={index} className="bg-slate-900/50 rounded-2xl border border-white/5 p-6 hover:border-blue-500/20 transition-all group/scene flex flex-col md:flex-row gap-6">
                                {/* Left: Text Content */}
                                <div className="flex-1">
                                    <div className="inline-block px-2 py-0.5 rounded bg-white/5 text-[10px] text-slate-400 border border-white/10 mb-3">
                                        SCENE {String(index + 1).padStart(2, '0')}
                                    </div>
                                    <h4 className="text-lg font-bold text-white mb-4 font-outfit">{scene.title.split('：')[1] || scene.title}</h4>
                                    <ul className="space-y-2 mb-4">
                                        {scene.points.map((point, i) => (
                                            <li key={i} className="flex gap-2 items-start text-sm text-slate-400">
                                                <div className="mt-1.5 w-1 h-1 rounded-full bg-blue-500 shrink-0"></div>
                                                <span className="leading-relaxed">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    {scene.extraTags && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {scene.extraTags.map(tag => (
                                                <span key={tag} className="text-[10px] px-2 py-1 rounded bg-blue-900/20 text-blue-300 border border-blue-500/10">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                
                                {/* Right: Video Placeholder */}
                                <div className="w-full md:w-48 aspect-video md:aspect-[4/3] bg-slate-800 rounded-xl relative overflow-hidden shrink-0 group-hover/scene:shadow-lg transition-all border border-white/5">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm group-hover/scene:bg-blue-600 transition-colors">
                                            <Play size={16} className="text-white ml-0.5" fill="currentColor" />
                                        </div>
                                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Video Demo</span>
                                    </div>
                                    {/* Abstract Grid Line */}
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_infinite]"></div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>

        {/* Separator */}
        <div className="relative py-8 flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent w-full absolute"></div>
            <div className="bg-[#020617] px-4 relative z-10 text-slate-500 text-sm font-medium tracking-widest uppercase">
                Powered By
            </div>
        </div>

        {/* Base Module Header */}
        <div className="text-center mb-12">
             <h3 className="text-3xl font-bold text-white font-outfit mb-4">素材生产底座 <span className="text-slate-500">Material Production Base</span></h3>
             <p className="text-slate-400 max-w-2xl mx-auto">
                底层能力支持，为各行业解决方案提供源源不断的创意生产力。
             </p>
        </div>

        {/* Base Module Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature Column 1: Image Production */}
            <div className="h-full">
                <div className="h-full p-8 rounded-3xl bg-[#0f172a] border border-white/5 hover:border-blue-500/30 transition-colors group/card flex flex-col hover:-translate-y-2 duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover/card:scale-110 transition-transform border border-blue-500/20">
                        <Image size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">图片生产 Image Production</h3>
                    <ul className="space-y-3 text-slate-400 text-sm leading-relaxed mb-8 list-disc pl-4 marker:text-blue-500 flex-grow">
                        <li>文案一键生成海报 / 场景图</li>
                        <li>商品图自动匹配应用场景</li>
                        <li>多风格素材快速生成</li>
                        <li>多尺寸一键适配各平台版位</li>
                    </ul>
                    <div className="h-32 bg-slate-900 rounded-xl overflow-hidden relative mt-auto border border-white/5">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent"></div>
                        <div className="absolute bottom-3 left-3 flex gap-2">
                            <div className="w-8 h-10 rounded bg-slate-800 border border-white/10 shadow-lg transform -rotate-6 transition-transform group-hover/card:-rotate-12"></div>
                            <div className="w-10 h-8 rounded bg-slate-700 border border-white/10 shadow-lg z-10"></div>
                            <div className="w-8 h-8 rounded bg-slate-800 border border-white/10 shadow-lg transform rotate-3 transition-transform group-hover/card:rotate-12"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Column 2: Video Production */}
            <div className="h-full">
                    <div className="h-full p-8 rounded-3xl bg-[#0f172a] border border-white/5 hover:border-purple-500/30 transition-colors group/card flex flex-col hover:-translate-y-2 duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover/card:scale-110 transition-transform border border-purple-500/20">
                        <Video size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">视频生产 Video Production</h3>
                    <ul className="space-y-3 text-slate-400 text-sm leading-relaxed mb-8 list-disc pl-4 marker:text-purple-500 flex-grow">
                        <li>产品图快速生成演示视频</li>
                        <li>视频结构模板化，批量替换产品、画面与文案</li>
                        <li>AI 短片与影视级虚拟制片，多风格品牌内容制作</li>
                    </ul>
                        <div className="h-32 bg-slate-900 rounded-xl overflow-hidden relative flex items-center justify-center mt-auto border border-white/5 group-hover/card:bg-slate-800/80 transition-colors">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center border border-white/20 z-10 shadow-lg group-hover/card:scale-110 transition-transform">
                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Column 3: Automation & Delivery */}
            <div className="h-full">
                    <div className="h-full p-8 rounded-3xl bg-[#0f172a] border border-white/5 hover:border-green-500/30 transition-colors group/card flex flex-col hover:-translate-y-2 duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 mb-6 group-hover/card:scale-110 transition-transform border border-green-500/20">
                        <Settings size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">自动化工具与交付</h3>
                    <ul className="space-y-3 text-slate-400 text-sm leading-relaxed mb-8 list-disc pl-4 marker:text-green-500 flex-grow">
                        <li>自动拆解视频结构，搭建专属素材生产产线</li>
                        <li>客户专项项目表管理，支持压缩包 / 网盘 / 直传投放素材库</li>
                    </ul>
                        <div className="h-32 bg-slate-900 rounded-xl overflow-hidden relative p-4 mt-auto border border-white/5 flex flex-col justify-center gap-3">
                            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 w-full animate-[shimmer_2s_infinite] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)]"></div>
                            </div>
                            <div className="flex gap-2">
                            <div className="h-8 w-8 bg-slate-800 rounded flex items-center justify-center text-[10px] text-slate-400">ZIP</div>
                            <div className="h-8 w-8 bg-slate-800 rounded flex items-center justify-center text-[10px] text-slate-400">Cloud</div>
                            <div className="h-8 flex-1 bg-green-900/20 border border-green-500/20 rounded flex items-center justify-center text-[10px] text-green-400">Delivered</div>
                            </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }
      `}</style>
    </section>
  );
};

export default SectionCreative;