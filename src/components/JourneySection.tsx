import React from 'react';
import { JOURNEY_STATS } from '../data';
import { Award, Briefcase, CheckCircle, TrendingUp } from 'lucide-react';

interface JourneySectionProps {
  currentLanguage: 'en' | 'ta';
}

export default function JourneySection({ currentLanguage }: JourneySectionProps) {
  const stats = JOURNEY_STATS;

  // Assign distinct icons to the metrics
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Briefcase className="w-5 h-5 text-indigo-600" />;
      case 1:
        return <TrendingUp className="w-5 h-5 text-teal-600" />;
      case 2:
        return <CheckCircle className="w-5 h-5 text-amber-600" />;
      case 3:
        return <Award className="w-5 h-5 text-rose-600" />;
      default:
        return <Briefcase className="w-5 h-5" />;
    }
  };

  return (
    <section id="journey" className="py-20 bg-linear-to-b from-white to-slate-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Achievements & Progress' : 'சாதனைகள் மற்றும் முன்னேற்றம்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            {currentLanguage === 'en' ? 'Our Journey So Far' : 'இதுவரை எங்களது பயணம்'}
          </h3>
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-4"></div>
        </div>

        {/* 4 Stat Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const label = currentLanguage === 'en' ? stat.label : stat.labelTa;
            return (
              <div
                key={idx}
                id={`stat-box-${idx}`}
                className="relative bg-white border border-gray-100 rounded-2xl p-8 shadow-xs hover:shadow-md transition-all duration-300 group overflow-hidden"
              >
                {/* Decorative subtle background gradient dot */}
                <div className={`absolute -right-10 -bottom-10 w-32 h-32 bg-radial from-slate-100 to-transparent opacity-50 rounded-full group-hover:scale-110 transition-transform duration-300`}></div>
                
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    {getIcon(idx)}
                  </div>
                  {/* Miniature progress line */}
                  <div className="w-16 h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-brand-primary rounded-full"></div>
                  </div>
                </div>

                {/* Stat Value */}
                <span className="block text-3xl sm:text-4xl font-serif font-extrabold text-gray-900 tracking-tight mb-2 relative z-10">
                  {stat.value}
                </span>

                {/* Stat Label */}
                <h4 className="text-sm font-bold text-gray-800 tracking-tight mb-1 relative z-10">
                  {label}
                </h4>

                {/* Subtext */}
                <p className="text-xs text-gray-400 relative z-10">
                  {stat.subtext}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Quote of Progress */}
        <div className="mt-12 bg-sky-50/50 border border-sky-100/60 rounded-2xl p-6 text-center max-w-4xl mx-auto">
          <p className="text-sm font-medium text-brand-primary leading-relaxed">
            {currentLanguage === 'en'
              ? '“Every rupee deployed under the Thoothukudi District Welfare Society undergoes stringent financial audits and is completely optimized for grassroots impact. We thank our corporate sponsors for making this possible.”'
              : '“தூத்துக்குடி மாவட்ட நலச் சங்கத்தின் கீழ் ஒதுக்கப்படும் ஒவ்வொரு ரூபாயும் தணிக்கை செய்யப்பட்டு, தகுதியான பணிகளுக்கு மட்டுமே முழுமையாகப் பயன்படுத்தப்படுகிறது. இதற்கு ஆதரவளிக்கும் கார்ப்பரேட் பங்களிப்பாளர்களுக்கு எங்கள் மனமார்ந்த நன்றிகள்.”'}
          </p>
        </div>

      </div>
    </section>
  );
}
