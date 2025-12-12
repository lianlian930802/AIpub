import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop", 
    subtitle: "GLOBAL MARKETING MATRIX",
    title: "连接全球流量",
    titleHighlight: "重塑增长边界",
    description: "利用 AI 驱动的全球化营销网络，打破地域限制，精准触达每一个潜在用户。",
    themeColor: "blue"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1620641788421-7f1a91b3a36f?q=80&w=2000&auto=format&fit=crop",
    subtitle: "AI CREATIVE ENGINE",
    title: "无限创意生成",
    titleHighlight: "释放品牌潜能",
    description: "秒级生成千人千面的营销素材，让创意不再是增长的瓶颈，而是引擎。",
    themeColor: "purple"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
    subtitle: "DATA INTELLIGENCE",
    title: "透视数据真相",
    titleHighlight: "决策智胜未来",
    description: "全链路归因分析与竞品洞察，让每一次预算投入都转化为实实在在的 ROI。",
    themeColor: "emerald"
  }
];

const HeroV4: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const autoplayRef = useRef<number | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const SLIDE_DURATION = 6000;

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
  };

  // Reset animation lock
  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 800); // Match CSS duration
    return () => clearTimeout(timer);
  }, [currentSlide]);

  // Autoplay logic
  useEffect(() => {
    // Reset progress bar animation
    if (progressRef.current) {
        progressRef.current.style.transition = 'none';
        progressRef.current.style.width = '0%';
        setTimeout(() => {
            if (progressRef.current) {
                progressRef.current.style.transition = `width ${SLIDE_DURATION}ms linear`;
                progressRef.current.style.width = '100%';
            }
        }, 50);
    }

    autoplayRef.current = setInterval(nextSlide, SLIDE_DURATION);
    return () => {
        if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [currentSlide]);

  return (
    <div className="relative bg-[#020617] h-screen min-h-[700px] overflow-hidden group/hero border-t border-white/10">
      
      {/* Label for Preview */}
      <div className="absolute top-4 left-4 z-50 bg-green-500/20 text-green-300 px-3 py-1 rounded text-xs font-bold border border-green-500/30">
        PREVIEW: HERO VARIANT 4 (Cinematic Carousel)
      </div>

      {/* --- SLIDES BACKGROUND --- */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Image with Ken Burns Effect */}
          <div className={`absolute inset-0 w-full h-full transform transition-transform duration-[8000ms] ease-out ${index === currentSlide ? 'scale-110' : 'scale-100'}`}>
             <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          </div>
          {/* Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80"></div>
        </div>
      ))}

      {/* --- CONTENT LAYER --- */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
                {slides.map((slide, index) => {
                    if (index !== currentSlide) return null;
                    return (
                        <div key={slide.id} className="text-white">
                            {/* Subtitle */}
                            <div className="overflow-hidden mb-4">
                                <div className="text-sm md:text-base font-bold tracking-[0.2em] text-blue-400 uppercase animate-slide-up">
                                    {slide.subtitle}
                                </div>
                            </div>

                            {/* Main Title */}
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-outfit leading-[1.1] mb-6 tracking-tight drop-shadow-lg">
                                <div className="overflow-hidden">
                                    <span className="block animate-reveal-text delay-100">{slide.title}</span>
                                </div>
                                <div className="overflow-hidden">
                                    <span className={`block text-transparent bg-clip-text bg-gradient-to-r ${
                                        slide.themeColor === 'blue' ? 'from-blue-400 to-cyan-400' :
                                        slide.themeColor === 'purple' ? 'from-purple-400 to-pink-400' :
                                        'from-emerald-400 to-teal-400'
                                    } animate-reveal-text delay-200`}>
                                        {slide.titleHighlight}
                                    </span>
                                </div>
                            </h1>

                            {/* Description */}
                            <div className="overflow-hidden mb-10 max-w-xl">
                                <p className="text-lg md:text-xl text-slate-200 font-light leading-relaxed animate-fade-in delay-300">
                                    {slide.description}
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in delay-500">
                                <button className="px-8 py-4 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-all flex items-center gap-2 group">
                                    立即开始
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white/20 transition-all flex items-center gap-2">
                                    <Play size={18} fill="currentColor" />
                                    查看案例
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>

      {/* --- CONTROLS --- */}
      
      {/* 1. Progress Indicators (Bottom) */}
      <div className="absolute bottom-12 left-0 w-full z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-4 max-w-2xl">
                {slides.map((slide, index) => (
                    <div 
                        key={slide.id} 
                        onClick={() => goToSlide(index)}
                        className={`cursor-pointer group relative pt-4 transition-all duration-300 ${index === currentSlide ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                    >
                        {/* Progress Line Container */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-white/20 rounded-full overflow-hidden">
                            {/* Active Progress Bar */}
                            {index === currentSlide && (
                                <div 
                                    ref={progressRef}
                                    className="h-full bg-white rounded-full w-0"
                                ></div>
                            )}
                            {/* Filled State for passed slides (Optional, kept simple for loop) */}
                        </div>
                        
                        <div className="hidden md:block">
                            <span className="text-xs font-bold tracking-widest text-slate-300 mb-1 block">0{index + 1}</span>
                            <span className="text-sm font-medium text-white">{slide.subtitle}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 2. Arrow Navigation (Right) */}
      <div className="absolute bottom-12 right-8 z-30 flex gap-2">
        <button 
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all"
        >
            <ChevronLeft size={20} />
        </button>
        <button 
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all"
        >
            <ChevronRight size={20} />
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes revealText {
          from { transform: translateY(100%) skewY(5deg); opacity: 0; }
          to { transform: translateY(0) skewY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-slide-up {
            animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-reveal-text {
            animation: revealText 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0; /* Init hidden */
        }
        .animate-fade-in {
            animation: fadeIn 0.8s ease-out forwards;
            opacity: 0; /* Init hidden */
        }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>
    </div>
  );
};

export default HeroV4;