import React from 'react';
import { ABOUT_SOCIETY } from '../data';
import aboutImg from '../assets/images/about_welfare_work_1782573133982.jpg';
import { Target, Compass, Sparkles } from 'lucide-react';

interface AboutUsProps {
  currentLanguage: 'en' | 'ta';
}

export default function AboutUs({ currentLanguage }: AboutUsProps) {
  const paragraphs = currentLanguage === 'en' ? ABOUT_SOCIETY.paragraphs : ABOUT_SOCIETY.paragraphsTa;
  const title = currentLanguage === 'en' ? ABOUT_SOCIETY.title : ABOUT_SOCIETY.titleTa;

  return (
    <section id="about" className="py-20 bg-white border-b border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Get To Know Us' : 'எங்களை அறிந்துகொள்ளுங்கள்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            {title}
          </h3>
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-4"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Text Content - 3 paragraphs */}
          <div className="lg:col-span-7 space-y-6">
            {paragraphs.map((p, index) => (
              <p 
                key={index} 
                className="text-base text-gray-600 leading-relaxed text-justify"
              >
                {p}
              </p>
            ))}

            {/* Quick Goals */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    {currentLanguage === 'en' ? 'Our Mission' : 'எங்கள் நோக்கம்'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {currentLanguage === 'en' ? 'Support rural areas' : 'கிராமங்களை ஆதரித்தல்'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-sky-50 text-brand-primary rounded-lg shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    {currentLanguage === 'en' ? 'Our Vision' : 'எங்கள் தொலைநோக்கு'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {currentLanguage === 'en' ? '100% CSR mobilization' : '100% சமூக நிதி விநியோகம்'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    {currentLanguage === 'en' ? 'Our Values' : 'எங்கள் கோட்பாடுகள்'}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {currentLanguage === 'en' ? 'Absolute transparency' : 'முழு வெளிப்படைத்தன்மை'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Social Work Image */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-2xl -m-3 transform -rotate-1 scale-102 -z-10"></div>
            
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white p-2">
              <img
                src={aboutImg}
                alt="Social support drive under district welfare society, Thoothukudi, India"
                className="w-full h-auto object-cover rounded-xl max-h-[380px]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Tiny stats floating overlay */}
            <div className="absolute -bottom-6 -right-6 bg-white border border-gray-100 shadow-xl p-4 rounded-xl max-w-xs hidden sm:block">
              <span className="text-2xl font-bold text-emerald-600 font-mono">100%</span>
              <p className="text-xs font-semibold text-gray-900 mt-0.5">
                {currentLanguage === 'en' ? 'Direct Rural Deployment' : 'கிராமப்புறங்களில் நேரடி நிதிப் பயன்பாடு'}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">
                {currentLanguage === 'en' ? 'No middleman or service commissions' : 'இடைத்தரகர்கள் இல்லாத நேரடி உதவிகள்'}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
