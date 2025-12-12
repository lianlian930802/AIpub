import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] text-white pt-24 pb-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold mb-6 font-outfit tracking-tight text-white">BlueVision</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              链接广告和科技、链接中国和全球、链接客户和用户、链接Web2.0和Web3.0。
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300">
                    <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-bold mb-6 font-outfit uppercase tracking-wider text-slate-300">Products</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              {['全球化服务体系', '出海产品矩阵', 'AI 矩阵', '海外推广解决方案'].map(item => (
                <li key={item}><a href="#" className="hover:text-blue-400 transition-colors hover:translate-x-1 inline-block">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
             <h4 className="text-sm font-bold mb-6 font-outfit uppercase tracking-wider text-slate-300">About Us</h4>
             <ul className="space-y-4 text-sm text-slate-500">
              {['了解蓝瀚', '成功案例', 'AI矩阵', '联系我们'].map(item => (
                <li key={item}><a href="#" className="hover:text-blue-400 transition-colors hover:translate-x-1 inline-block">{item}</a></li>
              ))}
            </ul>
          </div>

           <div>
             <h4 className="text-sm font-bold mb-6 font-outfit uppercase tracking-wider text-slate-300">Office</h4>
             <ul className="space-y-4 text-sm text-slate-500">
               <li><span className="block text-slate-300 mb-1 font-medium">北京</span> 朝阳区酒仙桥北路恒通国际创新园C9楼C座</li>
               <li><span className="block text-slate-300 mb-1 font-medium">上海</span> 徐汇区云锦路600号航汇大厦A栋15楼</li>
               <li><span className="block text-slate-300 mb-1 font-medium">深圳</span> 南山区前海海奕泰A座1902室</li>
             </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>© 2024 BLUEVISION. All Rights Reserved. 津ICP备17010840号-1</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;