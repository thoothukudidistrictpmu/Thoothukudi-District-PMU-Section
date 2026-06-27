import React from 'react';
import { CONTRIBUTORS } from '../data';
import { Award, ShieldAlert, Sparkles, Building2 } from 'lucide-react';

interface ContributorsProps {
  currentLanguage: 'en' | 'ta';
}

export default function Contributors({ currentLanguage }: ContributorsProps) {
  // Render custom polished SVG vector logos for the contributors
  const renderLogo = (type: 'spic' | 'vocport' | 'tcs' | 'hcl' | 'wipro' | 'ttps') => {
    switch (type) {
      case 'spic':
        return (
          <div className="flex items-center gap-2 font-bold text-emerald-900 tracking-wider">
            {/* SPIC Green leaf/fertilizer emblem */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-emerald-600 shrink-0" fill="currentColor">
              <path d="M50 15 C65 15 80 30 80 50 C80 70 65 85 50 85 C35 85 20 70 20 50 C20 30 35 15 50 15 Z" fill="none" stroke="currentColor" strokeWidth="6" />
              <path d="M50 15 Q50 50 80 50" fill="none" stroke="currentColor" strokeWidth="4" />
              <path d="M50 85 Q50 50 20 50" fill="none" stroke="currentColor" strokeWidth="4" />
              <path d="M50 35 C40 45 40 55 50 65 C60 55 60 45 50 35 Z" fill="currentColor" />
            </svg>
            <div className="flex flex-col items-start leading-none">
              <span className="text-lg font-black tracking-widest text-emerald-800">SPIC</span>
              <span className="text-[7px] font-mono font-bold text-gray-400">PETROCHEMICALS</span>
            </div>
          </div>
        );
      case 'vocport':
        return (
          <div className="flex items-center gap-2 font-serif font-bold text-blue-900 leading-none">
            {/* VOC Port Anchor & Ships */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-sky-700 shrink-0" fill="none" stroke="currentColor" strokeWidth="6">
              <circle cx="50" cy="50" r="35" strokeWidth="5" />
              {/* Anchor representation */}
              <path d="M50 25 L50 70" strokeWidth="6" />
              <path d="M35 55 Q50 75 65 55" strokeWidth="5" />
              <circle cx="50" cy="25" r="5" fill="currentColor" />
            </svg>
            <div className="flex flex-col items-start text-left">
              <span className="text-sm font-extrabold tracking-tight text-blue-900">VOC PORT</span>
              <span className="text-[7px] font-sans font-bold text-gray-400 uppercase tracking-widest">AUTHORITY</span>
            </div>
          </div>
        );
      case 'tcs':
        return (
          <div className="flex items-center gap-1 font-sans font-bold text-blue-900 tracking-tighter">
            {/* TCS Geometric connection logo */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-blue-600 shrink-0" fill="currentColor">
              <circle cx="25" cy="50" r="8" />
              <circle cx="50" cy="25" r="8" />
              <circle cx="50" cy="75" r="8" />
              <circle cx="75" cy="50" r="8" />
              <line x1="25" y1="50" x2="50" y2="25" stroke="currentColor" strokeWidth="4" />
              <line x1="50" y1="25" x2="75" y2="50" stroke="currentColor" strokeWidth="4" />
              <line x1="75" y1="50" x2="50" y2="75" stroke="currentColor" strokeWidth="4" />
              <line x1="50" y1="75" x2="25" y2="50" stroke="currentColor" strokeWidth="4" />
              <line x1="25" y1="50" x2="75" y2="50" stroke="currentColor" strokeWidth="2" strokeDasharray="1,1" />
            </svg>
            <div className="flex flex-col items-start leading-none pl-1">
              <span className="text-xl font-extrabold tracking-tight text-blue-900">TCS</span>
              <span className="text-[7px] font-mono tracking-widest text-gray-400 font-bold">CONSULTANCY</span>
            </div>
          </div>
        );
      case 'hcl':
        return (
          <div className="flex items-center gap-1 font-sans font-black tracking-tight text-indigo-900">
            {/* HCL Custom modern emblem */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-indigo-700 shrink-0" fill="none" stroke="currentColor" strokeWidth="8">
              <rect x="20" y="20" width="60" height="60" rx="10" strokeWidth="8" />
              <path d="M40 35 L40 65" strokeWidth="8" strokeLinecap="round" />
              <path d="M40 50 L60 50" strokeWidth="8" strokeLinecap="round" />
              <path d="M60 35 L60 65" strokeWidth="8" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col items-start leading-none pl-1">
              <span className="text-xl font-black tracking-tight text-indigo-800">HCLTech</span>
              <span className="text-[7px] font-mono tracking-wider text-gray-400 font-bold">HUMAN RELATIONS</span>
            </div>
          </div>
        );
      case 'wipro':
        return (
          <div className="flex items-center gap-1.5 font-sans font-bold text-gray-900">
            {/* Wipro multi-colored dots wheel */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 shrink-0" fill="currentColor">
              <circle cx="50" cy="50" r="30" fill="none" stroke="#e1e8ed" strokeWidth="1" />
              {/* Outer dots */}
              <circle cx="50" cy="20" r="5" fill="#3b82f6" />
              <circle cx="71" cy="29" r="5" fill="#10b981" />
              <circle cx="80" cy="50" r="5" fill="#f59e0b" />
              <circle cx="71" cy="71" r="5" fill="#ef4444" />
              <circle cx="50" cy="80" r="5" fill="#8b5cf6" />
              <circle cx="29" cy="71" r="5" fill="#ec4899" />
              <circle cx="20" cy="50" r="5" fill="#14b8a6" />
              <circle cx="29" cy="29" r="5" fill="#6366f1" />
              {/* Center core */}
              <circle cx="50" cy="50" r="8" fill="#1f2937" />
            </svg>
            <div className="flex flex-col items-start leading-none pl-0.5">
              <span className="text-lg font-black tracking-tight text-gray-800">wipro</span>
              <span className="text-[7px] font-mono tracking-widest text-gray-400 font-bold uppercase">APPLYING THOUGHT</span>
            </div>
          </div>
        );
      case 'ttps':
        return (
          <div className="flex items-center gap-2 font-sans font-bold text-amber-900 leading-tight text-left">
            {/* TTPS Thermal Power tower */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-amber-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="6">
              <path d="M30 85 L42 15 L58 15 L70 85 Z" strokeWidth="6" />
              <line x1="30" y1="85" x2="70" y2="85" strokeWidth="4" />
              <line x1="36" y1="50" x2="64" y2="50" strokeWidth="3" />
              <line x1="40" y1="30" x2="60" y2="30" strokeWidth="3" />
              <path d="M42 15 Q50 5 45 -5" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" />
              <path d="M58 15 Q66 5 61 -5" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" />
            </svg>
            <div className="flex flex-col items-start leading-none">
              <span className="text-sm font-extrabold tracking-tight text-amber-800">TTPS</span>
              <span className="text-[6.5px] font-sans font-bold text-gray-400 uppercase tracking-tight">THOOTHUKUDI THERMAL</span>
            </div>
          </div>
        );
      default:
        return <Building2 className="w-8 h-8 text-gray-400" />;
    }
  };

  return (
    <section id="contributors" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'CSR Partners' : 'கார்ப்பரேட் பங்களிப்பாளர்கள்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            {currentLanguage === 'en' ? 'Our Contributors' : 'நமது பங்களிப்பாளர்கள்'}
          </h3>
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-4"></div>
          <p className="text-sm text-gray-500 mt-4 max-w-2xl mx-auto">
            {currentLanguage === 'en' 
              ? 'We express our deepest gratitude to the elite corporations whose generous CSR contributions have pioneered life-changing initiatives across our district.'
              : 'நமது மாவட்டத்தின் வாழ்வாதாரத்தை மேம்படுத்த தங்களது கார்ப்பரேட் சமூகப் பொறுப்பு (CSR) நிதியை வழங்கி உதவும் பெருமைமிக்க நிறுவனங்களுக்கு எங்களது மனமார்ந்த நன்றிகள்.'}
          </p>
        </div>

        {/* Polished Grid for Logo Display */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {CONTRIBUTORS.map((contributor, idx) => (
            <div
              key={idx}
              id={`contributor-logo-${idx}`}
              className="bg-slate-50 hover:bg-white border border-gray-100 hover:border-gray-200/80 shadow-2xs hover:shadow-md p-6 rounded-2xl h-24 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 group"
              title={contributor.name}
            >
              <div className="filter grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100 transition-all duration-300">
                {renderLogo(contributor.logoType)}
              </div>
            </div>
          ))}
        </div>

        {/* Micro certification badge below */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left bg-sky-50/40 border border-sky-100/60 rounded-xl p-4 max-w-2xl mx-auto">
          <Sparkles className="w-5 h-5 text-brand-primary shrink-0 animate-pulse" />
          <p className="text-xs font-medium text-brand-primary">
            {currentLanguage === 'en'
              ? 'Join as a Contributor: Registered corporate entities can deploy scheduled CSR investments with tax-exemption benefit under Section 80G.'
              : 'பங்களிப்பாளராக இணையுங்கள்: பதிவுசெய்யப்பட்ட நிறுவனங்கள் தங்கள் சமூக பங்களிப்பு நிதியை செலுத்தி, 80G சட்டத்தின் கீழ் வரிவிலக்கு பெறலாம்.'}
          </p>
        </div>

      </div>
    </section>
  );
}
