import React from 'react';
import SectionTitle from './ui/SectionTitle';
import { Radar, Globe, MessageSquare, ArrowUpRight, Flame, Play, Activity, ScanLine, MousePointer2 } from 'lucide-react';

const SectionDecision: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] relative">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="智能洞察 Decision Intelligence"
          subtitle="利用大数据与AI技术，全方位洞察市场趋势、竞品动向与舆情反馈，让每一次营销决策都有据可依。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Traffic Radar */}
          <div className="group relative bg-[#0f172a] rounded-[2rem] p-1 border border-white/5 hover:border-blue-500/50 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>
            
            <div className="relative h-full bg-[#0B1120] rounded-[1.8rem] p-8 overflow-hidden flex flex-col">
                <div className="flex justify-between items-start mb-6 z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 group-hover:text-blue-300 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300">
                            <Radar className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white font-outfit">流量雷达</h3>
                            <p className="text-sm text-slate-500 font-medium">Traffic Radar</p>
                        </div>
                    </div>
                    <ArrowUpRight className="text-slate-600 group-hover:text-blue-400 transition-colors" />
                </div>
                
                <ul className="space-y-2 text-slate-400 text-sm mb-10 leading-relaxed list-disc pl-4 marker:text-blue-500 z-10 relative">
                    <li>一屏对比本品与竞品的流量规模、趋势与市场份额</li>
                    <li>定位各渠道表现，识别流量短板与机会</li>
                    <li>分析关键词表现，发现投放与SEO突破口</li>
                </ul>

                {/* Visual: PC Dashboard with Scanning Effect */}
                <div className="relative mt-auto w-full group-hover:-translate-y-1 transition-transform duration-700">
                    {/* Glass Browser Frame */}
                    <div className="rounded-t-xl bg-[#1e293b]/60 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden relative z-0">
                        <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-red-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-yellow-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-green-500/50 transition-colors"></div>
                            </div>
                            <div className="ml-4 h-4 w-32 bg-white/5 rounded-full"></div>
                        </div>
                        
                        {/* Screen Area */}
                        <div className="aspect-[16/9] bg-[#0f172a] relative overflow-hidden">
                             {/* Base Image with Blend Mode */}
                             <img 
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" 
                                alt="Traffic Dashboard" 
                                className="w-full h-full object-cover opacity-40 mix-blend-luminosity group-hover:opacity-60 group-hover:mix-blend-normal transition-all duration-700"
                             />
                             {/* Gradient Mask to fade bottom */}
                             <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/50 to-transparent"></div>

                             {/* Overlay Animation: Scanning Line */}
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent w-[50%] h-full transform -skew-x-12 translate-x-[-150%] group-hover:animate-scan"></div>
                             
                             {/* Overlay: Data Points */}
                             <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
                             <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse delay-700"></div>
                             
                             {/* Floating Card Overlay */}
                             <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur border border-white/10 rounded-lg p-3 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                 <div className="flex items-center gap-3">
                                     <div className="p-1.5 bg-blue-500/20 rounded">
                                         <ScanLine size={14} className="text-blue-400" />
                                     </div>
                                     <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                         <div className="h-full w-2/3 bg-blue-500 rounded-full animate-[loading_2s_ease-in-out_infinite]"></div>
                                     </div>
                                     <span className="text-[10px] text-blue-300 font-mono">ANALYZING</span>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Card 2: Social Listening */}
          <div className="group relative bg-[#0f172a] rounded-[2rem] p-1 border border-white/5 hover:border-purple-500/50 transition-all duration-500 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>
            
            <div className="relative h-full bg-[#0B1120] rounded-[1.8rem] p-8 overflow-hidden flex flex-col">
                <div className="flex justify-between items-start mb-6 z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400 group-hover:text-purple-300 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300">
                            <Globe className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white font-outfit">社媒聆听</h3>
                            <p className="text-sm text-slate-500 font-medium">Social Listening</p>
                        </div>
                    </div>
                     <ArrowUpRight className="text-slate-600 group-hover:text-purple-400 transition-colors" />
                </div>
                
                <ul className="space-y-2 text-slate-400 text-sm mb-10 leading-relaxed list-disc pl-4 marker:text-purple-500 z-10 relative">
                    <li>看清社媒声量、口碑与内容打法，拆解竞品传播策略</li>
                    <li>持续监测社媒数据波动，捕捉危机信号与内容爆点</li>
                    <li>还原跨平台完整传播链路</li>
                </ul>

                {/* Visual: Map Background + Video Player Overlay */}
                 <div className="relative mt-auto w-full group-hover:-translate-y-1 transition-transform duration-700">
                    <div className="rounded-t-xl bg-[#1e293b]/60 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden relative z-0">
                         <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                             <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-red-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-yellow-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-green-500/50 transition-colors"></div>
                            </div>
                            <div className="ml-4 h-4 w-24 bg-white/5 rounded-full"></div>
                        </div>
                        
                        <div className="aspect-[16/9] bg-[#0f172a] relative overflow-hidden group/video-container">
                             {/* Background Map Image */}
                             <img 
                                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop" 
                                alt="Social Analysis Dashboard" 
                                className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-700 scale-105 group-hover:scale-110"
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent"></div>
                             
                             {/* Floating Video Player Card */}
                             <div className="absolute inset-0 flex items-center justify-center p-6">
                                <div className="w-full max-w-[240px] aspect-video bg-black/80 rounded-lg border border-white/10 shadow-2xl overflow-hidden relative transform group-hover:scale-105 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
                                    <img 
                                        src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400&auto=format&fit=crop" 
                                        alt="Video Thumbnail"
                                        className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity"
                                    />
                                    {/* Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:bg-purple-600 group-hover:border-purple-500 transition-all duration-300">
                                            <Play size={14} fill="currentColor" className="text-white ml-0.5" />
                                        </div>
                                    </div>
                                    {/* Live Badge */}
                                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-red-500/20 backdrop-blur px-1.5 py-0.5 rounded border border-red-500/20">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                                        <span className="text-[8px] font-bold text-red-400">LIVE TRACKING</span>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Card 3: Sentiment Monitoring */}
          <div className="group relative bg-[#0f172a] rounded-[2rem] p-1 border border-white/5 hover:border-emerald-500/50 transition-all duration-500 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>
            
            <div className="relative h-full bg-[#0B1120] rounded-[1.8rem] p-8 overflow-hidden flex flex-col">
                <div className="flex justify-between items-start mb-6 z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 group-hover:text-emerald-300 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300">
                            <MessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white font-outfit">舆情监测</h3>
                            <p className="text-sm text-slate-500 font-medium">Sentiment Monitoring</p>
                        </div>
                    </div>
                     <ArrowUpRight className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                </div>
                
                <ul className="space-y-2 text-slate-400 text-sm mb-10 leading-relaxed list-disc pl-4 marker:text-emerald-500 z-10 relative">
                    <li>聚合品牌与竞品全网声量，一屏掌握整体舆情温度</li>
                    <li>拆解按时间 / 地区 / 平台的传播趋势，提前预警风险</li>
                    <li>提炼风险点与机会点，为公关回应与传播策略提供依据</li>
                </ul>

                {/* Visual: Charts Background + Data Overlay */}
                 <div className="relative mt-auto w-full group-hover:-translate-y-1 transition-transform duration-700">
                    <div className="rounded-t-xl bg-[#1e293b]/60 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden relative z-0">
                         <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                             <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-red-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-yellow-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-green-500/50 transition-colors"></div>
                            </div>
                            <div className="ml-4 h-4 w-20 bg-white/5 rounded-full"></div>
                        </div>
                         
                        <div className="aspect-[16/9] bg-[#0f172a] relative overflow-hidden">
                             <img 
                                src="https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=800&auto=format&fit=crop" 
                                alt="Sentiment Dashboard" 
                                className="w-full h-full object-cover opacity-30 mix-blend-luminosity group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent"></div>
                             
                             {/* Central Sentiment Score Animation */}
                             <div className="absolute inset-0 flex items-center justify-center">
                                 <div className="relative w-24 h-24 flex items-center justify-center">
                                     {/* Spinning Ring */}
                                     <div className="absolute inset-0 border-2 border-emerald-500/20 rounded-full"></div>
                                     <div className="absolute inset-0 border-t-2 border-emerald-400 rounded-full animate-spin"></div>
                                     
                                     {/* Center Circle */}
                                     <div className="w-16 h-16 bg-slate-900/80 backdrop-blur rounded-full flex flex-col items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                                         <span className="text-emerald-400 font-bold text-lg">78%</span>
                                         <span className="text-[8px] text-slate-500 uppercase">Positive</span>
                                     </div>
                                 </div>
                             </div>

                             {/* Waveform Overlay at bottom */}
                             <div className="absolute bottom-0 left-0 right-0 h-12 flex items-end justify-between px-4 pb-2 opacity-50">
                                 {[...Array(15)].map((_, i) => (
                                     <div key={i} 
                                          className="w-1.5 bg-emerald-500/50 rounded-t-sm transition-all duration-500" 
                                          style={{
                                              height: `${20 + Math.random() * 60}%`,
                                              animation: `pulse 1.5s ease-in-out infinite ${i * 0.1}s`
                                          }}
                                     ></div>
                                 ))}
                             </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Card 4: Inspiration Center */}
          <div className="group relative bg-[#0f172a] rounded-[2rem] p-1 border border-white/5 hover:border-orange-500/50 transition-all duration-500 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>
            
            <div className="relative h-full bg-[#0B1120] rounded-[1.8rem] p-8 overflow-hidden flex flex-col">
                <div className="flex justify-between items-start mb-6 z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 text-orange-400 group-hover:text-orange-300 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all duration-300">
                            <Flame className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white font-outfit">创意中心</h3>
                            <p className="text-sm text-slate-500 font-medium">Inspiration Center</p>
                        </div>
                    </div>
                     <ArrowUpRight className="text-slate-600 group-hover:text-orange-400 transition-colors" />
                </div>
                
                <ul className="space-y-2 text-slate-400 text-sm mb-10 leading-relaxed list-disc pl-4 marker:text-orange-500 z-10 relative">
                    <li>聚合全球高表现广告素材，一眼看清同品类在各国的爆款打法</li>
                    <li>智能拆解 TOP 创意的画面、文案、节奏与受众指向</li>
                    <li>基于爆款要素一键二创，生成符合品牌调性与本地市场的测试素材</li>
                </ul>

                {/* Visual: Gallery Background + Selection Overlay */}
                 <div className="relative mt-auto w-full group-hover:-translate-y-1 transition-transform duration-700">
                    <div className="rounded-t-xl bg-[#1e293b]/60 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden relative z-0">
                         <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                             <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-red-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-yellow-500/50 transition-colors"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 group-hover:bg-green-500/50 transition-colors"></div>
                            </div>
                            <div className="ml-4 h-4 w-28 bg-white/5 rounded-full"></div>
                        </div>
                         
                        <div className="aspect-[16/9] bg-[#0f172a] relative overflow-hidden">
                             <img 
                                src="https://images.unsplash.com/photo-1616499370260-485b3e5ed653?q=80&w=800&auto=format&fit=crop" 
                                alt="Creative Gallery" 
                                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700"
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent"></div>
                             
                             {/* Overlay Grid simulating analysis */}
                             <div className="absolute inset-0 p-4 grid grid-cols-3 gap-3">
                                 {[...Array(6)].map((_, i) => (
                                     <div key={i} className={`rounded-md border border-white/5 relative group/item overflow-hidden transition-all duration-300 ${i === 1 ? 'border-orange-500/50 bg-orange-500/10' : ''}`}>
                                         {i === 1 && (
                                             <div className="absolute top-1 right-1 bg-orange-500 text-white text-[8px] font-bold px-1 rounded">HOT</div>
                                         )}
                                         {/* Hover highlight effect */}
                                         <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                                     </div>
                                 ))}
                             </div>
                             
                             {/* Floating Cursor/Action */}
                             <div className="absolute top-1/2 left-1/2 transform translate-x-4 translate-y-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                 <MousePointer2 className="text-orange-400 fill-orange-400/20 drop-shadow-lg" size={24} />
                             </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
      <style>{`
        @keyframes scan {
            0% { transform: translateX(-150%) skewX(-12deg); }
            100% { transform: translateX(350%) skewX(-12deg); }
        }
        .animate-scan {
            animation: scan 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default SectionDecision;