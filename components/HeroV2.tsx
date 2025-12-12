import React from 'react';
import { ArrowRight, Play, Layers, Zap, BarChart3 } from 'lucide-react';

const HeroV2: React.FC = () => {
  return (
    <div className="relative bg-[#020617] overflow-hidden min-h-screen flex flex-col justify-center py-20 border-t border-white/10">
      
      {/* Label for Preview */}
      <div className="absolute top-4 left-4 z-50 bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded text-xs font-bold border border-yellow-500/30">
        PREVIEW: HERO VARIANT 2 (Fluid & Glass)
      </div>

      {/* --- Background: Fluid Mesh Gradient --- */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[20%] w-[60vw] h-[60vw] bg-blue-600/30 rounded-full blur-[100px] mix-blend-screen animate-blob"></div>
          <div className="absolute top-[10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/30 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-10%] left-[30%] w-[60vw] h-[60vw] bg-cyan-600/20 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-4000"></div>
          {/* Noise Overlay */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors cursor-pointer">
           <span className="flex h-2 w-2 relative">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
             <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
           </span>
           <span className="text-sm font-medium text-slate-200">BlueVision AI Engine 2.0 已上线</span>
           <ArrowRight size={14} className="text-slate-400" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-8 font-outfit leading-[1.1]">
          让创意 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">像水一样</span> <br/>
          流动与生长
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          打破灵感枯竭的边界。BlueVision 利用生成式 AI 技术，为您源源不断地输送高质量营销素材与投放策略。
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button className="px-8 py-4 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1">
                开始免费试用
            </button>
            <button className="px-8 py-4 rounded-full bg-white/5 text-white font-bold text-lg hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2 backdrop-blur-sm">
                <Play size={18} fill="currentColor" /> 观看演示视频
            </button>
        </div>

        {/* Hero Visual: Floating Interface Stack */}
        <div className="relative w-full max-w-5xl mx-auto perspective-1000 group">
             {/* Glow behind the cards */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-500/20 blur-[100px] rounded-full"></div>

             {/* Main Interface Card */}
             <div className="relative bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden aspect-[16/9] transform group-hover:rotate-x-2 transition-transform duration-700 ease-out">
                 {/* Fake Browser Header */}
                 <div className="h-12 border-b border-white/5 bg-white/5 flex items-center px-4 gap-4">
                     <div className="flex gap-2">
                         <div className="w-3 h-3 rounded-full bg-slate-600/50"></div>
                         <div className="w-3 h-3 rounded-full bg-slate-600/50"></div>
                         <div className="w-3 h-3 rounded-full bg-slate-600/50"></div>
                     </div>
                     <div className="flex-1 flex justify-center">
                         <div className="w-1/3 h-6 bg-black/20 rounded-md flex items-center justify-center text-[10px] text-slate-500 font-mono">bluevision.ai/dashboard</div>
                     </div>
                 </div>
                 {/* App Content Placeholder */}
                 <div className="p-8 grid grid-cols-12 gap-6 h-full">
                     <div className="col-span-3 bg-white/5 rounded-xl border border-white/5 p-4 space-y-3">
                         <div className="w-8 h-8 rounded bg-blue-500/20 mb-4"></div>
                         <div className="h-2 w-3/4 bg-slate-700 rounded"></div>
                         <div className="h-2 w-1/2 bg-slate-700 rounded"></div>
                         <div className="h-2 w-2/3 bg-slate-700 rounded"></div>
                     </div>
                     <div className="col-span-9 grid grid-rows-2 gap-6">
                         <div className="grid grid-cols-3 gap-4">
                             {[1,2,3].map(i => (
                                 <div key={i} className="bg-black/40 rounded-xl border border-white/5 overflow-hidden relative group/item">
                                     <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                                     <div className="p-4">
                                         <div className="w-full aspect-video bg-slate-800 rounded-lg mb-2 relative overflow-hidden">
                                             <img src={`https://images.unsplash.com/photo-${i === 1 ? '1620641788421-7f1a91b3a36f' : i === 2 ? '1550745165-9bc0b252726f' : '1535378473815-385554302633'}?q=80&w=300&auto=format&fit=crop`} className="w-full h-full object-cover opacity-60" />
                                         </div>
                                         <div className="h-2 w-1/2 bg-slate-700 rounded"></div>
                                     </div>
                                 </div>
                             ))}
                         </div>
                         <div className="bg-white/5 rounded-xl border border-white/5 p-6 flex items-end gap-2 relative overflow-hidden">
                             {/* Chart */}
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-shine"></div>
                             {[30, 50, 45, 70, 60, 90, 65, 85].map((h,i) => (
                                 <div key={i} style={{height: `${h}%`}} className="flex-1 bg-gradient-to-t from-blue-600 to-indigo-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"></div>
                             ))}
                         </div>
                     </div>
                 </div>
             </div>

             {/* Floating Elements (Parallax) */}
             <div className="absolute -left-12 top-1/3 w-64 bg-[#1e293b] border border-white/10 rounded-xl p-4 shadow-2xl animate-float opacity-90 hidden md:block">
                 <div className="flex items-center gap-3 mb-3">
                     <div className="p-2 bg-green-500/20 rounded-lg text-green-400"><Zap size={16} /></div>
                     <div>
                         <div className="text-xs text-slate-400">Efficiency</div>
                         <div className="text-lg font-bold text-white">+350%</div>
                     </div>
                 </div>
                 <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                     <div className="h-full w-[85%] bg-green-500 rounded-full"></div>
                 </div>
             </div>

             <div className="absolute -right-8 bottom-12 w-56 bg-[#1e293b] border border-white/10 rounded-xl p-4 shadow-2xl animate-float-delayed opacity-90 hidden md:block">
                 <div className="flex items-center gap-3">
                     <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Layers size={16} /></div>
                     <div>
                         <div className="text-xs text-slate-400">Assets Generated</div>
                         <div className="text-lg font-bold text-white">12,450</div>
                     </div>
                 </div>
             </div>

        </div>

      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default HeroV2;