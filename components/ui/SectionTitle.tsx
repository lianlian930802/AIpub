import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`mb-20 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white font-outfit">
        {title}
      </h2>
      <div className={`h-1 w-24 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full mb-8 ${align === 'center' ? 'mx-auto' : ''}`}></div>
      <p className={`text-lg md:text-xl max-w-3xl leading-relaxed text-slate-400 ${align === 'center' ? 'mx-auto' : ''}`}>
        {subtitle}
      </p>
    </div>
  );
};

export default SectionTitle;