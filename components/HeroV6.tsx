import React from 'react';
import { ArrowRight, Play, Sparkles, Zap, Globe, Layers } from 'lucide-react';

const row1 = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop",
];

const row2 = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620641788421-7f1a91b3a36f?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500&auto=format&fit=crop",
];

const row3 = [
  "https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616499370260-485b3e5ed653?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=500&auto=format&fit=crop",
];

const MarqueeRow = ({ images, direction = 'left', speed = '30s', className = '' }: { images: string[], direction?: 'left' | 'right', speed?: string, className?: string }) => (
  <div className={`flex gap-6 overflow-hidden select-none ${className}`}>
    <div 
      className={`flex gap-6 min-w-full shrink-0 ${direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'}`} 
      style={{ animationDuration: speed }}
    >
      {[...images, ...images, ...images].map((src, i) => (
        <div key={i} className="relative w-[300px] h-[200px] rounded-2xl overflow-hidden shadow-2xl border border-white/5 group">
          <img src={src} alt="Matrix Asset" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-110 grayscale group-hover:grayscale-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          {/* Card Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      ))}
    </div>
    <div 
      className={`flex gap-6 min-w-full shrink-0 ${direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'}`} 
      style={{ animationDuration: speed }}
    >
      {[...images, ...images, ...images].map((src, i) => (
        <div key={`dup-${i}`} className="relative w-[300px] h-[200px] rounded-2xl overflow-hidden shadow-2xl border border-white/5 group">
          <img src={src} alt="Matrix Asset" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-110 grayscale group-hover:grayscale-0" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
           <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      ))}
    </div>
  </div>
);

const HeroV6: React.FC = () => {
  return (
    <div id="ai-matrix" className="relative bg-[#020617] min-h-screen overflow-hidden flex flex-col justify-center items-center py-20 border-t border-white/10 group/hero">
      
      {/* Label for Preview */}
      <div className="absolute top-4 left-4 z-50 bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded text-xs font-bold border border-cyan-500/30">
        PREVIEW: HERO VARIANT 6 (Matrix Stream)
      </div>

      {/* --- Background: Infinite Scrolling Streams --- */}
      <div className="absolute inset-0 flex flex-col justify-center items-center gap-8 opacity-40 scale-110 rotate-[-8deg] origin-center pointer-events-none">
          {/* Top Row: Moves Left */}
          <MarqueeRow images={row1} direction="left" speed="60s" className="blur-[1px]" />
          
          {/* Middle Row: Moves Right (Highlight) */}
          <MarqueeRow images={row2} direction="right" speed="50s" className="scale-110 z-10 brightness-125" />
          
          {/* Bottom Row: Moves Left */}
          <MarqueeRow images={row3} direction="left" speed="65s" className="blur-[1px]" />
      </div>

      {/* Vignette Overlay to focus center */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#020617]/40 to-[#020617]"></div>
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#020617]/80 to-[#020617]"></div>
      
      {/* --- Foreground: Main Content Card --- */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        
        <div className="inline-flex items-center justify-center p-[1px] rounded-full bg-gradient-to-r from-blue-500/50 via-cyan-500/50 to-purple-500/50 backdrop-blur-3xl mb-8 animate-fade-in-up shadow-[0_0_20px_rgba(34,211,238,0.3)]">
           <div className="px-6 py-2 rounded-full bg-[#020617] flex items-center gap-2">
              <Sparkles size={14} className="text-cyan-400 animate-pulse" />
              <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200 uppercase tracking-widest">
                  BlueVision AI Matrix
              </span>
           </div>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter mb-8 font-outfit leading-[0.9] drop-shadow-2xl">
          SCALE YOUR <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">IMPACT</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed drop-shadow-lg bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/5">
          海量创意，自动分发。构建<span className="text-white font-medium">全时区、全语言、全平台</span>的 AI 内容矩阵。
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group relative px-10 py-5 bg-white text-slate-950 rounded-full font-bold text-xl overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform">
                <span className="relative z-10 flex items-center gap-2">
                    构建我的矩阵 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-200 via-white to-blue-200 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            
            <button className="px-10 py-5 rounded-full bg-[#0f172a]/60 backdrop-blur-md border border-white/20 text-white font-bold text-xl hover:bg-white/10 transition-all flex items-center gap-3 group hover:border-white/40">
                <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play size={14} fill="currentColor" />
                </div>
                观看演示
            </button>
        </div>

        {/* Floating Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
                { label: "Assets / Day", val: "10k+", icon: Layers },
                { label: "Countries", val: "200+", icon: Globe },
                { label: "Languages", val: "80+", icon: Globe },
                { label: "Efficiency", val: "10x", icon: Zap }
            ].map((stat, i) => (
                <div key={i} className="bg-gradient-to-b from-[#1e293b]/80 to-[#0f172a]/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl text-center group hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-center mb-2 text-slate-500 group-hover:text-cyan-400 transition-colors">
                        <stat.icon size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white font-outfit mb-1">{stat.val}</div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">{stat.label}</div>
                </div>
            ))}
        </div>

      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        @keyframes marquee-reverse {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse linear infinite;
        }
        .animate-fade-in-up {
            animation: fadeInUp 1s ease-out forwards;
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .bg-radial-gradient {
            background-image: radial-gradient(circle at center, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
};

export default HeroV6;