import React from 'react';
import SectionTitle from './ui/SectionTitle';
import { BarChart, PieChart, TrendingUp, Filter, ArrowUp } from 'lucide-react';

const SectionGrowth: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] relative">
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="增长看板 Growth Dashboard"
          subtitle="数据驱动业务增长，打通多平台数据壁垒，实现广告投放与素材效果的深度归因分析。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ad Performance */}
          <div className="bg-[#0f172a] rounded-[2.5rem] shadow-2xl border border-white/5 overflow-hidden hover:border-blue-500/30 transition-all duration-500 group">
             <div className="bg-gradient-to-r from-blue-900/40 to-slate-900/40 p-8 relative border-b border-white/5">
                <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-4 -translate-y-4">
                    <BarChart size={120} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-3 relative z-10 font-outfit">
                   <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><BarChart size={24} /></div>
                   广告投放看板
                </h3>
                <p className="text-slate-400 text-sm mt-2 pl-[3.25rem]">Ad Performance Attribution</p>
             </div>
             <div className="p-8 md:p-10">
                <ul className="space-y-6 mb-10">
                   {[
                       "汇总多平台账号与本地数据，一屏看清核心投放指标与进度。",
                       "自定义国家、媒体、产品等维度，快速锁定高效组合与问题点。",
                       "实时跟踪每日投放趋势与预算消耗，避免超投漏投。",
                       "搭配 AI 数据助手，对话式追问波动原因，自动给出优化方向与机会点。"
                   ].map((item, idx) => (
                       <li key={idx} className="flex gap-4 items-start">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)] shrink-0"></div>
                          <p className="text-slate-400 text-sm leading-relaxed">{item}</p>
                       </li>
                   ))}
                </ul>
                <div className="bg-[#020617] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
                   <div className="flex justify-between items-end mb-6">
                       <div>
                           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Total ROI</p>
                           <p className="text-3xl font-bold text-white flex items-center gap-3">245.8% <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full flex items-center border border-green-500/20"><ArrowUp size={12} /> 12%</span></p>
                       </div>
                   </div>
                   <div className="flex gap-3 items-end h-32 justify-between px-2">
                      {[40, 60, 35, 80, 50, 90, 65].map((h, i) => (
                          <div key={i} className="w-full bg-slate-800/50 rounded-t-sm relative overflow-hidden" style={{height: `${h}%`}}>
                              <div className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-sm transition-all duration-1000 opacity-80 group-hover:opacity-100" style={{animation: `grow 1s ease-out ${i*0.1}s forwards`, height: '100%'}}></div>
                          </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>

          {/* Creative Performance */}
          <div className="bg-[#0f172a] rounded-[2.5rem] shadow-2xl border border-white/5 overflow-hidden hover:border-purple-500/30 transition-all duration-500 group">
             <div className="bg-gradient-to-r from-purple-900/40 to-slate-900/40 p-8 relative border-b border-white/5">
                 <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-4 -translate-y-4">
                    <PieChart size={120} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-3 relative z-10 font-outfit">
                   <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><PieChart size={24} /></div>
                   素材分析看板
                </h3>
                <p className="text-slate-400 text-sm mt-2 pl-[3.25rem]">Creative Performance Insights</p>
             </div>
             <div className="p-8 md:p-10">
                <ul className="space-y-6 mb-10">
                    {[
                        "统一查看 Meta / Google / TikTok 等多平台素材表现。",
                        "对比消耗、展示、点击等核心指标，快速识别优劣创意。",
                        "支持条件筛选与导出，为素材迭代和复盘决策提供数据依据。"
                    ].map((item, idx) => (
                       <li key={idx} className="flex gap-4 items-start">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)] shrink-0"></div>
                          <p className="text-slate-400 text-sm leading-relaxed">{item}</p>
                       </li>
                   ))}
                </ul>
                 <div className="mt-auto grid grid-cols-2 gap-4">
                   <div className="aspect-video bg-slate-900 rounded-xl flex items-center justify-center relative border border-white/5 overflow-hidden group/card cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-tr from-green-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
                      <span className="text-xs text-slate-500 font-bold z-10">Creative A</span>
                      <div className="absolute top-2 right-2 bg-green-500/20 border border-green-500/20 text-green-400 text-[10px] px-2 py-1 rounded font-bold backdrop-blur-md z-10">CTR 2.4%</div>
                      {/* Fake waveform */}
                      <div className="absolute bottom-0 left-0 w-full h-8 flex items-end gap-0.5 px-2 pb-2 opacity-30">
                          {[...Array(10)].map((_,i) => <div key={i} className="flex-1 bg-green-500 rounded-t-sm" style={{height: `${Math.random()*100}%`}}></div>)}
                      </div>
                   </div>
                   <div className="aspect-video bg-slate-900 rounded-xl flex items-center justify-center relative border border-white/5 overflow-hidden group/card cursor-pointer">
                       <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
                      <span className="text-xs text-slate-500 font-bold z-10">Creative B</span>
                       <div className="absolute top-2 right-2 bg-red-500/20 border border-red-500/20 text-red-400 text-[10px] px-2 py-1 rounded font-bold backdrop-blur-md z-10">CTR 0.8%</div>
                       <div className="absolute bottom-0 left-0 w-full h-8 flex items-end gap-0.5 px-2 pb-2 opacity-30">
                          {[...Array(10)].map((_,i) => <div key={i} className="flex-1 bg-red-500 rounded-t-sm" style={{height: `${Math.random()*100}%`}}></div>)}
                      </div>
                   </div>
                 </div>
             </div>
          </div>
        </div>
      </div>
       <style>{`
        @keyframes grow {
            from { transform: scaleY(0); transform-origin: bottom; }
            to { transform: scaleY(1); transform-origin: bottom; }
        }
      `}</style>
    </section>
  );
};

export default SectionGrowth;