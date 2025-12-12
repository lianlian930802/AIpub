import React from 'react';
import { X, Send } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-[#0f172a] border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(59,130,246,0.2)] overflow-hidden animate-in fade-in zoom-in-95 duration-200 slide-in-from-bottom-4">
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <div className="mb-6">
             <span className="text-blue-500 font-bold tracking-wider text-xs uppercase mb-2 block">Contact Us</span>
             <h3 className="text-2xl font-bold text-white font-outfit">获取定制方案</h3>
             <p className="text-slate-400 text-sm mt-2">请填写您的需求，BlueVision 专家团队将在 24 小时内为您提供专属增长策略。</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); alert('感谢您的提交，我们会尽快联系您！'); }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 ml-1">姓名 <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" placeholder="您的姓名" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 ml-1">公司 <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" placeholder="公司名称" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 ml-1">工作邮箱 <span className="text-red-500">*</span></label>
              <input required type="email" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" placeholder="name@company.com" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 ml-1">咨询意向</label>
              <div className="relative">
                <select className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer">
                    <option>申请产品演示 (Demo)</option>
                    <option>出海营销解决方案咨询</option>
                    <option>AI 内容生产服务</option>
                    <option>品牌出海全案代理</option>
                    <option>其他合作</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 ml-1">需求描述</label>
              <textarea rows={3} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none placeholder:text-slate-600" placeholder="请简要描述您的业务挑战或需求..."></textarea>
            </div>

            <div className="pt-2">
                <button type="submit" className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2">
                    <span className="relative z-10 flex items-center gap-2">提交咨询 <Send size={16} /></span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
            </div>
            
            <p className="text-center text-[10px] text-slate-500 mt-4">
                提交即表示您同意 BlueVision 的<a href="#" className="text-blue-400 hover:underline">隐私政策</a>与<a href="#" className="text-blue-400 hover:underline">服务条款</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;