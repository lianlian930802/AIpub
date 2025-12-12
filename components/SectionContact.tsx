import React, { useState } from 'react';
import SectionTitle from './ui/SectionTitle';
import { Send, Check, Sparkles } from 'lucide-react';

const SectionContact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '电商',
    industryOther: '',
    hasAccount: 'no',
    contactPerson: '',
    interests: [] as string[]
  });

  const [submitted, setSubmitted] = useState(false);

  const interestOptions = [
    "流量雷达", "社媒洞察", "定制舆情监测", "爆款创意中心",
    "电商素材解决方案", "游戏素材解决方案", "金融素材解决方案",
    "数字人定制", "广告投放看板", "素材分析看板", "达人管理平台"
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Simulate API call
    setTimeout(() => {
        setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
      return (
        <section className="py-32 bg-[#020617] relative border-t border-white/5 flex items-center justify-center">
            <div className="max-w-2xl mx-auto px-4 text-center">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/30">
                    <Check size={48} className="text-green-400" />
                </div>
                <h2 className="text-4xl font-bold text-white mb-4 font-outfit">提交成功！</h2>
                <p className="text-slate-400 text-lg mb-8">
                    感谢您的咨询。我们的专家团队已收到您的需求，将在 24 小时内与您取得联系。
                </p>
                <button 
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all font-medium"
                >
                    返回表单
                </button>
            </div>
        </section>
      );
  }

  return (
    <section id="contact-form" className="py-32 bg-[#020617] relative border-t border-white/5">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="即刻开启 AI 营销之旅"
          subtitle="请填写以下信息，获取您的专属增长方案与产品演示权益。"
        />

        <div className="bg-[#0f172a] rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
                
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">您的称呼 <span className="text-red-500">*</span></label>
                        <input 
                            required 
                            type="text" 
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" 
                            placeholder="请输入姓名"
                            value={formData.name}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">电子邮箱 <span className="text-red-500">*</span></label>
                        <input 
                            required 
                            type="email" 
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" 
                            placeholder="name@company.com"
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">联系电话</label>
                        <input 
                            type="tel" 
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" 
                            placeholder="请输入手机号码"
                            value={formData.phone}
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">公司名称</label>
                        <input 
                            type="text" 
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" 
                            placeholder="请输入公司全称"
                            value={formData.company}
                            onChange={e => setFormData({...formData, company: e.target.value})}
                        />
                    </div>
                </div>

                {/* Industry */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">所在行业</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {["电商", "游戏", "APP", "其他"].map(opt => (
                            <button
                                key={opt}
                                type="button"
                                onClick={() => setFormData({...formData, industry: opt})}
                                className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                                    formData.industry === opt 
                                    ? 'bg-blue-600/20 border-blue-500 text-blue-400' 
                                    : 'bg-slate-900/50 border-white/10 text-slate-400 hover:bg-slate-800'
                                }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                    {formData.industry === '其他' && (
                        <div className="mt-2 animate-in fade-in slide-in-from-top-2">
                             <input 
                                type="text" 
                                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" 
                                placeholder="请填写具体行业"
                                value={formData.industryOther}
                                onChange={e => setFormData({...formData, industryOther: e.target.value})}
                            />
                        </div>
                    )}
                </div>

                {/* Account Status */}
                <div className="space-y-4 pt-2 border-t border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 ml-1">是否已经在蓝瀚开户</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${formData.hasAccount === 'yes' ? 'border-blue-500 bg-blue-500' : 'border-slate-600 bg-transparent group-hover:border-slate-500'}`}>
                                        {formData.hasAccount === 'yes' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                    </div>
                                    <input type="radio" className="hidden" name="hasAccount" value="yes" checked={formData.hasAccount === 'yes'} onChange={() => setFormData({...formData, hasAccount: 'yes'})} />
                                    <span className="text-slate-300 text-sm">是</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${formData.hasAccount === 'no' ? 'border-blue-500 bg-blue-500' : 'border-slate-600 bg-transparent group-hover:border-slate-500'}`}>
                                        {formData.hasAccount === 'no' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                    </div>
                                    <input type="radio" className="hidden" name="hasAccount" value="no" checked={formData.hasAccount === 'no'} onChange={() => setFormData({...formData, hasAccount: 'no'})} />
                                    <span className="text-slate-300 text-sm">否</span>
                                </label>
                            </div>
                        </div>

                        {formData.hasAccount === 'yes' && (
                             <div className="space-y-2 animate-in fade-in slide-in-from-left-2">
                                <label className="text-sm font-medium text-slate-300 ml-1">蓝瀚对接人</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600" 
                                    placeholder="请输入对接人姓名"
                                    value={formData.contactPerson}
                                    onChange={e => setFormData({...formData, contactPerson: e.target.value})}
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Interests (Multi-select) */}
                <div className="space-y-3 pt-2 border-t border-white/5">
                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                        感兴趣的 AI 能力 <span className="text-slate-500 text-xs font-normal">(多选)</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {interestOptions.map(item => {
                            const isSelected = formData.interests.includes(item);
                            return (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => handleInterestToggle(item)}
                                    className={`relative px-4 py-3 rounded-xl border text-sm text-left transition-all duration-200 flex items-center justify-between group ${
                                        isSelected 
                                        ? 'bg-blue-600/10 border-blue-500/50 text-blue-300 shadow-[0_0_15px_rgba(37,99,235,0.1)]' 
                                        : 'bg-slate-900/30 border-white/5 text-slate-400 hover:bg-slate-800 hover:border-white/10'
                                    }`}
                                >
                                    <span>{item}</span>
                                    {isSelected && <Check size={14} className="text-blue-400" />}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                    <button type="submit" className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2 transform active:scale-[0.99]">
                        <span className="relative z-10 flex items-center gap-2 text-lg">
                           <Sparkles size={18} className="text-yellow-300" /> 
                           提交申请
                           <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </button>
                    <p className="text-center text-xs text-slate-500 mt-4">
                        您的信息将被严格保密，仅用于 BlueVision 为您提供服务。
                    </p>
                </div>

            </form>
        </div>
      </div>
    </section>
  );
};

export default SectionContact;