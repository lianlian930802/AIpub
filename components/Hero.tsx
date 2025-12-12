import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Zap, Activity, MessageSquare, BarChart3, ChevronRight, Hexagon, Globe } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Simple parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div id="hero" className="relative bg-[#020617] overflow-hidden min-h-screen flex items-center pt-20">
      
      {/* --- Dynamic Tech Background --- */}
      {/* Grid Floor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow delay-1000"></div>

      {/* Cyberpunk Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
         <div className="absolute bottom-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
         <div className="absolute top-0 right-[20%] w-[1px] h-full bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* --- LEFT COLUMN: Typography & Content --- */}
          <div className="max-w-2xl relative z-20 pt-10 lg:pt-0">
            
            {/* Tech Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/30 border border-blue-500/30 backdrop-blur-md mb-8 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-300 text-xs font-bold tracking-wider font-mono uppercase">BlueVision AI Matrix v3.0</span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.1] font-outfit">
              智慧决策 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
                定义营销未来
              </span>
            </h1>
            
            {/* Subheadline with typing effect simulation */}
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light mb-10 max-w-xl border-l-2 border-blue-500/30 pl-6">
              以 AI 智能为核心，重构从洞察、创意生产到投放归因的全链路营销闭环。让数据驱动每一次增长。
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 mt-8">
              
              {/* Emphasized Primary Button */}
              <div className="relative group">
                {/* Pulsing Glow Background */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse-fast"></div>
                
                <button 
                  onClick={onContactClick}
                  className="relative px-10 py-5 rounded-full bg-white text-blue-950 font-extrabold text-xl flex items-center gap-3 overflow-hidden hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                  {/* Shimmer Effect */}
                  <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/80 to-transparent transform -skew-x-12 animate-shine opacity-50"></div>
                  
                  <span className="relative z-10">立即咨询</span>
                  <div className="relative z-10 bg-blue-100 p-1 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                     <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </div>
              
              <button 
                 onClick={() => document.getElementById('decision')?.scrollIntoView({ behavior: 'smooth' })}
                 className="group px-8 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2"
              >
                 <Play size={18} fill="currentColor" className="opacity-70 group-hover:text-blue-400 transition-colors" />
                 探索产品矩阵
              </button>
            </div>

            {/* Stats Row */}
            <div className="mt-16 flex items-center gap-8 border-t border-white/5 pt-8">
                <div>
                    <div className="text-3xl font-bold text-white font-outfit">500+</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Global Brands</div>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div>
                    <div className="text-3xl font-bold text-white font-outfit">100w+</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">AI Assets Gen</div>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                 <div>
                    <div className="text-3xl font-bold text-white font-outfit">20%</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Avg ROI Uplift</div>
                </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: 3D Visual Composition --- */}
          <div className="relative h-[600px] w-full hidden lg:block perspective-2000">
             <div 
                className="relative w-full h-full transform-3d transition-transform duration-100 ease-out"
                style={{ 
                    transform: `rotateY(${mousePosition.x * -0.5 - 10}deg) rotateX(${mousePosition.y * 0.5 + 5}deg) translateX(50px)` 
                }}
             >
                {/* 1. Main Dashboard Panel (Base Layer) */}
                <div className="absolute top-[10%] left-[10%] w-[550px] h-[350px] bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden transform-3d translate-z-0 group z-10">
                    {/* Header */}
                    <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-white/5">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">DASHBOARD.EXE</div>
                    </div>
                    {/* Content */}
                    <div className="p-6 relative">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <div className="text-slate-400 text-xs">Total Traffic</div>
                                <div className="text-3xl font-bold text-white font-outfit">2,458,930</div>
                            </div>
                            <div className="h-10 w-32">
                                {/* Sparkline */}
                                <div className="w-full h-full flex items-end gap-1">
                                    {[30, 45, 35, 60, 50, 75, 60, 80].map((h, i) => (
                                        <div key={i} style={{height: `${h}%`}} className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm opacity-80"></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* Map Graphic */}
                        <div className="w-full h-[160px] rounded-lg bg-[#0B1120] border border-white/5 relative overflow-hidden">
                             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-screen"></div>
                             <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                             <div className="absolute top-1/3 left-1/3 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        </div>
                    </div>
                    {/* Glossy overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
                </div>

                {/* 2. Floating Card: Creative Studio (Top Right) */}
                <div className="absolute top-[0%] right-[0%] w-[220px] bg-[#1e293b]/90 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-3d translate-z-20 animate-float">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                            <Zap size={16} />
                        </div>
                        <div className="text-sm font-bold text-white">Creative Gen</div>
                    </div>
                    <div className="w-full aspect-square bg-slate-900 rounded-lg overflow-hidden relative">
                         <img src="https://images.unsplash.com/photo-1620641788421-7f1a91b3a36f?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Creative" />
                         <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur px-2 py-0.5 rounded text-[10px] text-white">Rendering...</div>
                    </div>
                </div>

                {/* 3. Floating Card: Influencer Profile (Bottom Left) */}
                <div className="absolute bottom-[15%] left-[-5%] w-[240px] bg-[#1e293b]/90 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-3d translate-z-30 animate-float-delayed">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover" alt="User" />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">Sarah Jenkins</div>
                            <div className="text-[10px] text-green-400 flex items-center gap-1"><Activity size={10} /> High Match</div>
                        </div>
                    </div>
                    <div className="space-y-2 mt-2">
                         <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                             <div className="h-full w-[85%] bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                         </div>
                         <div className="flex justify-between text-[10px] text-slate-400">
                             <span>Engagement</span>
                             <span>8.5%</span>
                         </div>
                    </div>
                </div>

                {/* 4. Floating Card: Chat/Sentiment (Bottom Right) */}
                <div className="absolute bottom-[5%] right-[10%] w-[200px] bg-[#1e293b]/90 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-3d translate-z-10 animate-float">
                     <div className="flex items-center gap-2 mb-3">
                         <MessageSquare size={14} className="text-green-400" />
                         <span className="text-xs font-bold text-white">Sentiment Analysis</span>
                     </div>
                     <div className="flex gap-1 h-12 items-end">
                         {[40, 70, 50, 90, 60].map((h, i) => (
                             <div key={i} className="flex-1 bg-green-500/20 rounded-sm border border-green-500/30 relative">
                                 <div className="absolute bottom-0 w-full bg-green-500 opacity-60" style={{height: `${h}%`}}></div>
                             </div>
                         ))}
                     </div>
                </div>

                {/* Connecting Lines (Decorations) */}
                <div className="absolute top-[30%] left-[40%] w-[100px] h-[1px] bg-gradient-to-r from-blue-500/50 to-transparent transform-3d -rotate-45 translate-z-[-10px]"></div>
             </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-2000 {
            perspective: 2000px;
        }
        .transform-3d {
            transform-style: preserve-3d;
        }
        .translate-z-0 { transform: translateZ(0px); }
        .translate-z-10 { transform: translateZ(20px); }
        .translate-z-20 { transform: translateZ(40px); }
        .translate-z-30 { transform: translateZ(60px); }
        
        @keyframes float {
          0% { transform: translateZ(40px) translateY(0px); }
          50% { transform: translateZ(40px) translateY(-15px); }
          100% { transform: translateZ(40px) translateY(0px); }
        }
        @keyframes float-delayed {
          0% { transform: translateZ(60px) translateY(0px); }
          50% { transform: translateZ(60px) translateY(-10px); }
          100% { transform: translateZ(60px) translateY(0px); }
        }
        .animate-float {
            animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
            animation: float-delayed 7s ease-in-out infinite;
            animation-delay: 1s;
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.1); }
        }
        @keyframes pulse-fast {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }
        .animate-pulse-fast {
            animation: pulse-fast 2s ease-in-out infinite;
        }
        @keyframes shine {
            0% { transform: translateX(-150%) skewX(-12deg); }
            50%, 100% { transform: translateX(200%) skewX(-12deg); }
        }
        .animate-shine {
            animation: shine 4s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default Hero;