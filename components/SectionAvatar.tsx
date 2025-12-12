import React, { useState, useRef } from 'react';
import SectionTitle from './ui/SectionTitle';
import { User, Mic, MonitorPlay, Repeat, ArrowUpRight, Gamepad2, Zap, Play, Pause, Heart } from 'lucide-react';

const SectionAvatar: React.FC = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  return (
    <section className="py-32 bg-[#020617] overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-blue-900/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Content */}
          <div>
            <div className="mb-10">
              <span className="text-blue-500 font-bold tracking-wider text-sm uppercase mb-3 block">AI Digital Human</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-outfit leading-tight">
                AI 数字人 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">专属定制</span>
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed border-l-2 border-blue-500/50 pl-6">
                打造品牌专属的AI数字形象，打破时空限制，实现高频次、低成本、标准化的内容输出。
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: User, title: "超写实形象", desc: "数字人 3.0 模型还原真实表情与动作。提供通用形象库或品牌专属定制形象。" },
                { icon: MonitorPlay, title: "多场景适配", desc: "支持单人口播与生活化场景，满足自然无痕或情景式拆解复杂主题的营销需求。" },
                { icon: Repeat, title: "高效量产", desc: "结合视频模板形成标准化结构。支持周度大批量内容生产，稳定供给投放团队。" }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 group p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 border border-blue-500/20">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 font-outfit flex items-center gap-2">
                        {item.title} 
                        <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-blue-400" />
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-400 transition-colors">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Showcase of 3 Scenarios */}
          <div className="relative h-[600px] flex items-center justify-center lg:justify-end perspective-1000">
             
             {/* Container for the 3 Cards */}
             <div className="relative w-full max-w-[500px] h-[500px] flex justify-center items-center">
                
                {/* Scene 1: Game Overlay */}
                <div className="absolute w-[260px] h-[520px] bg-[#1a1a1a] rounded-[2.5rem] border-4 border-[#333] shadow-2xl transform transition-all duration-500 hover:z-30 hover:scale-105 group lg:-translate-x-40 lg:translate-y-4 hover:rotate-0 -rotate-6 z-10 bg-slate-900 overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-20"></div>
                    
                    {/* Screen Content */}
                    <div className="relative h-full w-full bg-slate-800 overflow-hidden">
                        {/* Game BG Placeholder */}
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-slate-900 opacity-50"></div>
                        <div className="absolute top-1/4 left-4 right-4 h-32 bg-indigo-500/10 border border-indigo-500/20 rounded-lg flex items-center justify-center">
                            <Gamepad2 className="text-indigo-400 opacity-50" size={48} />
                        </div>
                        
                        {/* Game UI Elements */}
                        <div className="absolute top-8 left-4 flex gap-1">
                             {[1,2,3].map(i => <Heart key={i} size={12} className="text-red-500 fill-red-500" />)}
                        </div>
                        <div className="absolute top-8 right-4 text-xs font-mono text-yellow-400">SCORE: 8848</div>

                        {/* Avatar Overlay */}
                        <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full border-2 border-white/20 overflow-hidden bg-slate-700 shadow-xl z-10">
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Avatar" />
                        </div>
                        <div className="absolute bottom-8 right-24 bg-black/60 backdrop-blur px-3 py-1 rounded-l-full text-[10px] text-white border-r-2 border-blue-500">
                             AI 讲解中...
                        </div>

                        {/* Label */}
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black to-transparent p-4 pt-12">
                            <h5 className="text-white font-bold text-sm">讲解前贴 + 联动</h5>
                            <p className="text-[10px] text-slate-300">游戏 / App / 场景画面</p>
                        </div>
                    </div>
                </div>

                {/* Scene 2: Lifestyle */}
                <div className="absolute w-[260px] h-[520px] bg-[#1a1a1a] rounded-[2.5rem] border-4 border-[#333] shadow-[0_0_50px_rgba(59,130,246,0.3)] transform transition-all duration-500 hover:z-30 hover:scale-105 group z-20 bg-slate-900 overflow-hidden">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-20"></div>
                     
                     {/* Screen Content */}
                     <div className="relative h-full w-full bg-slate-800 overflow-hidden">
                        {/* Lifestyle BG Placeholder */}
                        <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=400&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Office BG" />
                        
                        {/* Avatar Integrated */}
                        <div className="absolute bottom-0 left-0 w-full h-2/3">
                            <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover object-top mask-image-gradient" style={{maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'}} alt="Lifestyle Avatar" />
                        </div>

                        {/* Floating UI */}
                        <div className="absolute top-20 left-4 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl max-w-[180px]">
                            <div className="flex items-center gap-2 mb-1">
                                <Zap size={12} className="text-yellow-400" fill="currentColor" />
                                <span className="text-[10px] font-bold text-white">战术分析</span>
                            </div>
                            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full w-3/4 bg-yellow-400"></div>
                            </div>
                        </div>

                         {/* Label */}
                         <div className="absolute bottom-0 w-full bg-gradient-to-t from-black to-transparent p-4 pt-12">
                            <h5 className="text-white font-bold text-sm">生活化场景</h5>
                            <p className="text-[10px] text-slate-300">自然无痕 / 复杂主题拆解</p>
                        </div>
                     </div>
                </div>

                {/* Scene 3: Solo Broadcast (Clickable Video) */}
                <div 
                  className="absolute w-[260px] h-[520px] bg-[#1a1a1a] rounded-[2.5rem] border-4 border-[#333] shadow-2xl transform transition-all duration-500 hover:z-30 hover:scale-105 group lg:translate-x-40 lg:translate-y-4 hover:rotate-0 rotate-6 z-10 bg-slate-900 overflow-hidden cursor-pointer"
                  onClick={toggleVideo}
                >
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-20"></div>
                     
                     {/* Screen Content */}
                     <div className="relative h-full w-full bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
                         
                         <video 
                            ref={videoRef}
                            className="absolute inset-0 w-full h-full object-cover"
                            src="https://assets.mixkit.co/videos/preview/mixkit-man-talking-to-camera-video-call-2977-large.mp4" 
                            poster="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
                            playsInline
                            loop
                            onEnded={() => setIsVideoPlaying(false)}
                         />

                         {/* Play Button Overlay */}
                         {!isVideoPlaying && (
                           <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px] transition-all group-hover:bg-black/10">
                              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg group-hover:scale-110 transition-transform">
                                 <Play size={24} fill="white" className="text-white ml-1" />
                              </div>
                           </div>
                         )}
                         
                         {/* Subtitles Overlay (Matching User's Script) */}
                         <div className={`absolute bottom-16 left-3 right-3 transition-opacity duration-300 ${isVideoPlaying ? 'opacity-100' : 'opacity-80'}`}>
                              <div className="bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10 shadow-lg">
                                  <p className="text-[10px] text-white/90 leading-relaxed font-sans font-medium">
                                    "マジで、うちの『ジョーカー』のセンターとしての支配力やばすぎない？昨日のドラフトで2位指名権を引いて、さっくりジョーカーをゲットしたんだ。見ててよ、俺がナゲッツ王朝を再現してみせる！"
                                  </p>
                              </div>
                         </div>

                          {/* Label */}
                        <div className={`absolute bottom-0 w-full bg-gradient-to-t from-black to-transparent p-4 pt-12 transition-opacity duration-300 ${isVideoPlaying ? 'opacity-0' : 'opacity-100'}`}>
                            <h5 className="text-white font-bold text-sm">单人口播</h5>
                            <p className="text-[10px] text-slate-300">点击播放演示视频</p>
                        </div>
                     </div>
                </div>

             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAvatar;