import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '首页', href: '#' },
    { name: '全球化服务体系', href: '#' },
    { name: '出海产品矩阵', href: '#' },
    { name: '成功案例', href: '#' },
    { name: '了解蓝瀚', href: '#' },
    { name: 'AI矩阵', href: '#ai-matrix', active: true },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-4' 
          : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`rounded-full px-6 py-3 flex justify-between items-center transition-all duration-500 border ${
            isScrolled 
              ? 'bg-[#0f172a]/80 backdrop-blur-xl border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]' 
              : 'bg-transparent border-transparent'
          }`}
        >
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="relative group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
               <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative w-9 h-9 rounded-lg bg-[#0B1120] border border-white/10 flex items-center justify-center text-white font-bold font-outfit text-xl shadow-inner">B</div>
            </div>
            <span className="text-white text-xl font-bold font-outfit tracking-tight cursor-pointer" onClick={() => window.scrollTo(0,0)}>BlueVision</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  item.active 
                    ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                onClick={(e) => {
                    if(item.href.startsWith('#')) {
                        e.preventDefault();
                        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                    }
                }}
              >
                {item.name}
              </a>
            ))}
          </div>

           <div className="hidden lg:block">
             <button 
                onClick={onContactClick}
                className="group relative px-6 py-2.5 rounded-full text-sm font-bold text-white overflow-hidden bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors"
             >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative z-10 flex items-center gap-2">
                  联系我们
                </span>
             </button>
           </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-blue-400 focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-24 left-4 right-4 bg-[#0f172a]/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-4 overflow-hidden animate-in fade-in slide-in-from-top-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-4 py-3 rounded-xl text-base font-medium ${
                  item.active 
                    ? 'bg-blue-600/20 text-blue-300' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
                onClick={() => {
                    setIsMobileMenuOpen(false);
                    if(item.href.startsWith('#')) {
                        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                    }
                }}
              >
                {item.name}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-white/5">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onContactClick(); }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 rounded-xl text-base font-bold shadow-lg"
              >
                联系我们
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;