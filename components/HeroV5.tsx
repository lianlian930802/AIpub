import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Globe, Zap, BarChart3, Users, PlayCircle, MoveRight } from 'lucide-react';

const panels = [
  {
    id: 'global',
    title: 'Global Scale',
    zhTitle: '全球化网络',
    desc: '链接 200+ 国家与地区，本地化营销触达。',
    icon: Globe,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
    color: 'from-blue-500 to-cyan-400',
    accent: 'bg-blue-500',
    stat: '98% 覆盖率'
  },
  {
    id: 'creative',
    title: 'AI Creative',
    zhTitle: '智能创意生成',
    desc: '秒级生成千人千面的高转化素材。',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
    color: 'from-purple-500 to-pink-500',
    accent: 'bg-purple-500',
    stat: '10x 生产力'
  },
  {
    id: 'data',
    title: 'Data Insight',
    zhTitle: '全链路洞察',
    desc: '基于大模型的归因分析与决策支持。',
    icon: BarChart3,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop',
    color: 'from-emerald-500 to-teal-400',
    accent: 'bg-emerald-500',
    stat: 'ROI +45%'
  },
  {
    id: 'influencer',
    title: 'Influencer',
    zhTitle: '达人营销生态',
    desc: '全球百万级网红资源精准匹配。',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1600&auto=format&fit=crop',
    color: 'from-orange-500 to-red-400',
    accent: 'bg-orange-500',
    stat: '1M+ 达人库'
  }
];

const HeroV5: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);
  const requestRef = useRef<number | null>(null);

  // Auto-play logic
  useEffect(() => {
    if (isPaused) return;

    const interval = 4000; // Time per slide
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / interval, 1);
      progressRef.current = progress * 100;

      if (progress >= 1) {
        setActiveIndex((prev) => (prev + 1) % panels.length);
        progressRef.current = 0;
      } else {
        requestRef.current = requestAnimationFrame(animate);
      }
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [activeIndex, isPaused]);

  return (
    <div className="relative bg-[#020617] h-[900px] lg:h-screen min-h-[700px] flex flex-col border-t border-white/10 overflow-hidden font-inter">
      
      {/* Label for Preview */}
      <div className="absolute top-4 left-4 z-50 bg-red-500/20 text-red-300 px-3 py-1 rounded text-xs font-bold border border-red-500/30">
        PREVIEW: HERO VARIANT 5 (Accordion Matrix)
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col lg:flex-row w-full h-full relative group/container">
        
        {panels.map((panel, index) => {
          const isActive = index === activeIndex;
          
          return (
            <div 
              key={panel.id}
              className={`
                relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
                flex flex-col justify-end
                ${isActive ? 'lg:flex-[3] flex-[3]' : 'lg:flex-[1] flex-[1] hover:lg:flex-[1.2]'}
                border-b lg:border-b-0 lg:border-r border-white/10 last:border-0
                cursor-pointer
              `}
              onMouseEnter={() => { setActiveIndex(index); setIsPaused(true); }}
              onMouseLeave={() => setIsPaused(false)}
              onClick={() => setActiveIndex(index)}
            >
              {/* --- Background Layer --- */}
              <div className="absolute inset-0">
                <img 
                  src={panel.image} 
                  className={`w-full h-full object-cover transition-transform duration-1000 ${isActive ? 'scale-100 saturate-100' : 'scale-125 saturate-0 opacity-40'}`} 
                  alt={panel.title} 
                />
                {/* Dark Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent opacity-90"></div>
                <div className={`absolute inset-0 bg-gradient-to-b ${isActive ? 'opacity-0' : 'opacity-60'} from-black/80 to-transparent transition-opacity duration-500`}></div>
                
                {/* Active Color Tint */}
                <div className={`absolute inset-0 bg-gradient-to-r ${panel.color} mix-blend-overlay transition-opacity duration-500 ${isActive ? 'opacity-30' : 'opacity-0'}`}></div>
              </div>

              {/* --- Vertical Text (Collapsed State) --- */}
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                 <h3 className="text-2xl font-bold text-white/50 lg:-rotate-90 tracking-widest uppercase whitespace-nowrap lg:origin-center transform translate-y-8 lg:translate-y-0">
                    {panel.title}
                 </h3>
                 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50">
                    <panel.icon size={14} />
                 </div>
              </div>

              {/* --- Expanded Content Layer --- */}
              <div className={`relative z-10 p-8 md:p-12 lg:p-16 flex flex-col justify-end h-full transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute bottom-0 left-0 w-full'}`}>
                 
                 {/* Top Badge */}
                 <div className="absolute top-12 left-12 hidden lg:flex items-center gap-3">
                     <div className={`px-3 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider ${panel.accent} bg-opacity-20 border border-white/10 backdrop-blur-md`}>
                        Module 0{index + 1}
                     </div>
                     <div className="h-px w-12 bg-white/20"></div>
                 </div>

                 {/* Main Text Content */}
                 <div className="max-w-2xl relative">
                    {/* Decorative Line */}
                    <div className={`absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b ${panel.color} rounded-full`}></div>

                    <div className="flex items-center gap-3 mb-4">
                       <div className={`p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 ${panel.accent} bg-opacity-20 text-white`}>
                           <panel.icon size={24} />
                       </div>
                       <span className="text-blue-300 font-mono text-sm tracking-wider">{panel.title}</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-outfit leading-tight">
                       {panel.zhTitle}
                    </h2>
                    
                    <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
                       {panel.desc}
                    </p>

                    {/* Stats / Features */}
                    <div className="flex items-center gap-8 mb-8 border-t border-white/10 pt-6">
                        <div>
                            <div className="text-3xl font-bold text-white font-outfit">{panel.stat}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Performance</div>
                        </div>
                        <div className="h-10 w-px bg-white/10"></div>
                        <div className="flex -space-x-3">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-[10px] text-white">
                                    <div className={`w-2 h-2 rounded-full ${panel.accent}`}></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="group flex items-center gap-4 text-white font-bold text-lg hover:gap-6 transition-all duration-300">
                       <span className="border-b-2 border-white/30 pb-1 group-hover:border-white transition-colors">探索解决方案</span>
                       <MoveRight className={`transition-transform ${isActive ? 'translate-x-0' : '-translate-x-4'}`} />
                    </button>
                 </div>
              </div>

              {/* Progress Bar (Active Only) */}
              {isActive && (
                <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full z-20">
                    <div 
                        className={`h-full ${panel.accent} shadow-[0_0_10px_currentColor]`} 
                        style={{ width: `${isPaused ? 100 : progressRef.current}%`, transition: 'width 0.1s linear' }}
                    ></div>
                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroV5;