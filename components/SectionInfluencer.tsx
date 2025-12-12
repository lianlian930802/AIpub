import React from 'react';
import SectionTitle from './ui/SectionTitle';
import { Users, Search, ListChecks, Mail, FileText, CheckSquare, Clock, CheckCircle } from 'lucide-react';

const SectionInfluencer: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="达人管理 Influencer Management"
          subtitle="从筛选匹配到执行复盘，全流程数字化管理，连接全球优质达人资源。"
        />

        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white font-outfit">达人推荐与筛选 Profiling</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { icon: FileText, title: "Brief Auto-Parsing", desc: "一键生成达人筛选条件", color: "text-blue-400", bg: "hover:shadow-blue-500/20 hover:border-blue-500/30" },
               { icon: Search, title: "Smart Matching", desc: "结合历史内容与数据表现匹配高契合达人", color: "text-purple-400", bg: "hover:shadow-purple-500/20 hover:border-purple-500/30" },
               { icon: ListChecks, title: "Recommendation", desc: "明确标注理由，帮助内部快速对齐", color: "text-pink-400", bg: "hover:shadow-pink-500/20 hover:border-pink-500/30" },
             ].map((item, i) => (
                <div key={i} className={`bg-[#0f172a] p-10 rounded-[2rem] border border-white/5 shadow-xl text-center hover:-translate-y-2 transition-all duration-300 ${item.bg}`}>
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${item.color} mb-6 shadow-lg`}>
                      <item.icon size={28} />
                    </div>
                    <h4 className="font-bold text-xl mb-4 font-outfit text-white">{item.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
             ))}
          </div>
        </div>

        {/* Project Management Card with Video Background */}
        <div className="relative rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden group">
           
           {/* Video Background Layer */}
           <div className="absolute inset-0 z-0">
               <video 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-700 scale-105"
                  autoPlay
                  muted
                  loop
                  playsInline
                  src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-global-network-15065-large.mp4"
               ></video>
               {/* Gradient Overlay Mask for Readability */}
               <div className="absolute inset-0 bg-[#0B1120]/95 md:bg-gradient-to-r md:from-[#0B1120] md:via-[#0B1120]/85 md:to-[#0B1120]/40"></div>
               {/* Additional Tint */}
               <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
           </div>
           
           <div className="relative z-10 p-8 md:p-16">
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                     <h3 className="text-3xl md:text-4xl font-bold mb-6 font-outfit text-white leading-tight">
                        项目管理与执行 <br/>
                        <span className="text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Project Management & Execution</span>
                     </h3>
                     <p className="text-slate-300 mb-10 leading-relaxed text-lg font-light max-w-lg">
                        打通建联、议价、寄样、脚本、排期、上线到复盘的全流程管理。标准化任务流与模板执行，极大减少人工跟单和沟通成本。
                     </p>
                     <div className="space-y-4">
                        {[
                            { icon: Mail, text: "建联邮件自动化与进度管理" },
                            { icon: CheckSquare, text: "关键节点自动提醒与合规风控" },
                            { icon: Users, text: "实时关联内容与数据表现，助力复盘优化" }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors backdrop-blur-md group/item">
                                <item.icon className="text-slate-400 group-hover/item:text-blue-400 transition-colors" size={20} />
                                <span className="text-sm font-medium tracking-wide text-slate-200">{item.text}</span>
                            </div>
                        ))}
                     </div>
                  </div>
                  
                  <div className="relative">
                      {/* Glass Card UI */}
                     <div className="bg-[#1e293b]/60 backdrop-blur-xl rounded-[2rem] p-8 border border-white/20 shadow-2xl relative overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                        {/* Inner Reflection */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col gap-8">
                            <div className="flex justify-between items-end">
                               <div>
                                   <span className="text-[10px] text-blue-300 uppercase tracking-widest font-bold block mb-2">Campaign Progress</span>
                                   <span className="text-4xl font-bold font-outfit text-white">85%</span>
                               </div>
                               <div className="flex -space-x-3">
                                   {[1,2,3].map(n => <div key={n} className="w-10 h-10 rounded-full bg-slate-700 border-2 border-[#1e293b] flex items-center justify-center text-[10px] text-white">U{n}</div>)}
                               </div>
                            </div>
                            
                            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                               <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full w-[85%] shadow-[0_0_15px_rgba(139,92,246,0.5)] relative overflow-hidden">
                                   <div className="absolute inset-0 bg-white/30 w-full animate-[shimmer_2s_infinite]"></div>
                               </div>
                            </div>
                            
                            <div className="space-y-3">
                               {[
                                   { label: "Influencer Selection", status: "DONE", color: "text-green-400", border: "border-green-500/20", bg: "bg-green-500/10" },
                                   { label: "Contract & Payment", status: "DONE", color: "text-green-400", border: "border-green-500/20", bg: "bg-green-500/10" },
                                   { label: "Content Review", status: "IN PROGRESS", color: "text-yellow-400", border: "border-yellow-500/20", bg: "bg-yellow-500/10" }
                               ].map((step, idx) => (
                                   <div key={idx} className={`flex items-center justify-between p-4 rounded-xl border bg-[#0f172a]/50 ${step.border}`}>
                                      <span className="text-sm text-slate-300">{step.label}</span>
                                      <span className={`text-[10px] font-bold px-2 py-1 rounded ${step.bg} ${step.color}`}>{step.status}</span>
                                   </div>
                               ))}
                            </div>
                        </div>
                     </div>
                  </div>
               </div>
           </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default SectionInfluencer;