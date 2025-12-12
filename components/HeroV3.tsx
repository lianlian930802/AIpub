import React from 'react';
import { Play, Globe, Cpu, BarChart, ArrowUpRight, MessageSquare, ScanFace } from 'lucide-react';

const HeroV3: React.FC = () => {
  return (
    <div className="relative bg-[#020617] min-h-screen flex items-center py-20 border-t border-white/10">
       
      {/* Label for Preview */}
      <div className="absolute top-4 left-4 z-50 bg-purple-500/20 text-purple-300 px-3 py-1 rounded text-xs font-bold border border-purple-500/30">
        PREVIEW: HERO VARIANT 3 (Bento Grid)
      </div>

       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:60px_60px]"></div>
       <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
               
               {/* Left Column: Text */}
               <div className="lg:col-span-5">
                   <div className="inline-block px-3 py-1 bg-indigo-950/50 border border-indigo-500/30 rounded-lg text-indigo-300 text-xs font-bold tracking-widest mb-6">
                       ENTERPRISE SOLUTION
                   </div>
                   <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 font-outfit leading-tight">
                       构建您的 <br/>
                       <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">全域营销矩阵</span>
                   </h1>
                   <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                       集成数据洞察、创意生产与达人管理的一站式 AI 营销操作系统。用技术重塑增长曲线。
                   </p>
                   
                   <div className="flex flex-col gap-4">
                       <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                           <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                               <Cpu size={20} className="text-white" />
                           </div>
                           <div>
                               <div className="text-white font-bold text-sm">AI 核心驱动</div>
                               <div className="text-slate-500 text-xs">自主研发垂直行业大模型</div>
                           </div>
                           <ArrowUpRight size={16} className="ml-auto text-slate-500 group-hover:text-white" />
                       </div>
                       
                       <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                           <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                               <Globe size={20} className="text-white" />
                           </div>
                           <div>
                               <div className="text-white font-bold text-sm">全球化视野</div>
                               <div className="text-slate-500 text-xs">覆盖 200+ 国家与地区流量</div>
                           </div>
                            <ArrowUpRight size={16} className="ml-auto text-slate-500 group-hover:text-white" />
                       </div>
                   </div>

                   <div className="mt-10 flex gap-4">
                       <button className="px-6 py-3 bg-white text-indigo-950 font-bold rounded-lg hover:bg-slate-200 transition-colors">
                           预约演示
                       </button>
                       <button className="px-6 py-3 border border-white/20 text-white font-bold rounded-lg hover:bg-white/5 transition-colors">
                           查看案例
                       </button>
                   </div>
               </div>

               {/* Right Column: Bento Grid */}
               <div className="lg:col-span-7 h-[600px] relative">
                   <div className="grid grid-cols-6 grid-rows-6 gap-4 h-full">
                       
                       {/* Block 1: Video/Hero Media (Large) */}
                       <div className="col-span-4 row-span-4 bg-slate-900 rounded-2xl overflow-hidden relative border border-white/10 group">
                           <img src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                           <div className="absolute bottom-6 left-6 right-6">
                               <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between">
                                   <div className="flex items-center gap-3">
                                       <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                           <Play size={14} fill="white" className="text-white" />
                                       </div>
                                       <div>
                                           <div className="text-white text-xs font-bold">Showreel 2024</div>
                                           <div className="text-slate-400 text-[10px]">02:14</div>
                                       </div>
                                   </div>
                                   <div className="h-8 w-24 flex items-center gap-0.5">
                                       {[...Array(12)].map((_,i) => (
                                           <div key={i} className="flex-1 bg-white/40 rounded-full animate-pulse" style={{height: `${Math.random() * 100}%`, animationDelay: `${i*0.1}s`}}></div>
                                       ))}
                                   </div>
                               </div>
                           </div>
                       </div>

                       {/* Block 2: Data Stat (Small) */}
                       <div className="col-span-2 row-span-2 bg-[#1e293b] rounded-2xl p-4 border border-white/10 flex flex-col justify-between hover:border-green-500/50 transition-colors">
                           <div className="flex justify-between items-start">
                               <div className="p-2 bg-green-500/10 rounded-lg text-green-400"><BarChart size={18} /></div>
                               <span className="text-green-400 text-xs font-bold">+24%</span>
                           </div>
                           <div>
                               <div className="text-2xl font-bold text-white font-outfit">1.2M</div>
                               <div className="text-slate-500 text-xs">Reach Growth</div>
                           </div>
                       </div>

                       {/* Block 3: AI Chat (Tall) */}
                       <div className="col-span-2 row-span-4 bg-[#1e293b] rounded-2xl border border-white/10 relative overflow-hidden p-4 flex flex-col">
                           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                           <div className="mb-4 flex items-center gap-2">
                               <MessageSquare size={16} className="text-indigo-400" />
                               <span className="text-xs font-bold text-white">AI Assistant</span>
                           </div>
                           <div className="flex-1 space-y-3 overflow-hidden">
                               <div className="bg-white/5 p-2 rounded-lg rounded-tl-none text-[10px] text-slate-300">
                                   分析本周 ROI 下滑原因
                               </div>
                               <div className="bg-indigo-600/20 border border-indigo-500/20 p-2 rounded-lg rounded-tr-none text-[10px] text-indigo-200">
                                   检测到欧美区 CTR 下降 15%，建议更换 B 版开头素材...
                               </div>
                               <div className="bg-white/5 p-2 rounded-lg rounded-tl-none text-[10px] text-slate-300">
                                   生成优化方案
                               </div>
                               <div className="flex gap-1 mt-2">
                                   <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
                                   <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
                                   <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
                               </div>
                           </div>
                       </div>

                       {/* Block 4: Avatar Preview (Wide) */}
                       <div className="col-span-4 row-span-2 bg-[#1e293b] rounded-2xl border border-white/10 overflow-hidden relative group">
                            <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#1e293b] to-transparent"></div>
                            <div className="absolute top-4 left-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <ScanFace size={18} className="text-purple-400" />
                                    <span className="text-white font-bold text-sm">Digital Avatar</span>
                                </div>
                                <p className="text-slate-400 text-xs max-w-[150px]">Customized brand ambassador generating content 24/7.</p>
                            </div>
                            {/* Scanning Effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent w-full h-1/2 translate-y-[-150%] group-hover:translate-y-[250%] transition-transform duration-1000 ease-in-out"></div>
                       </div>

                   </div>
               </div>

           </div>
       </div>
    </div>
  );
};

export default HeroV3;