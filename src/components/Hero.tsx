import React from 'react';
import { ArrowRight, Award, ShieldCheck, Heart } from 'lucide-react';
import heroImg from '../assets/images/community_impact_1782573114103.jpg';

interface HeroProps {
  currentLanguage: 'en' | 'ta';
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ currentLanguage, onNavigate }: HeroProps) {
  return (
    <section id="hero-section" className="relative bg-linear-to-b from-slate-50 to-white pt-10 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full text-brand-primary text-xs font-semibold w-fit">
              <Award className="w-3.5 h-3.5" />
              <span>
                {currentLanguage === 'en' 
                  ? 'Official Administrative Welfare Body' 
                  : 'அதிகாரப்பூர்வ மாவட்ட நிர்வாக நல அமைப்பு'}
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 tracking-tight leading-tight">
              {currentLanguage === 'en' ? (
                <>
                  Seeding <span className="text-brand-primary">Growth</span>,<br />
                  Fostering Regional <span className="text-brand-secondary">Welfare</span>
                </>
              ) : (
                <>
                  வளர்ச்சியை <span className="text-brand-primary">விதைப்போம்</span>,<br />
                  வளமிக்க <span className="text-brand-secondary">தூத்துக்குடி படைப்போம்</span>
                </>
              )}
            </h2>
            
            <p className="text-base text-gray-600 leading-relaxed">
              {currentLanguage === 'en' 
                ? 'Welcome to the official online portal of Thoothukudi District Welfare Society. We unite corporate capital, administrative integrity, and local commitment to elevate public life, strengthen rural education, and restore agricultural prosperity.'
                : 'தூத்துக்குடி மாவட்ட நலச் சங்கத்தின் அதிகாரப்பூர்வ இணையதளத்திற்கு உங்களை அன்புடன் வரவேற்கிறோம். கார்ப்பரேட் நிதிப் பங்களிப்பு, மாவட்ட நிர்வாகத்தின் வெளிப்படைத்தன்மை மற்றும் உள்ளூர் மக்களின் கூட்டு முயற்சியோடு எங்களின் சமூக நலப் பணிகள் தொடர்கின்றன.'}
            </p>

            {/* Micro Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="flex flex-col items-start p-3 bg-white border border-gray-100 rounded-xl shadow-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-500 mb-1" />
                <span className="text-xs font-bold text-gray-900">
                  {currentLanguage === 'en' ? 'Verified CSR' : 'உறுதிசெய்யப்பட்ட CSR'}
                </span>
              </div>
              <div className="flex flex-col items-start p-3 bg-white border border-gray-100 rounded-xl shadow-xs">
                <Heart className="w-5 h-5 text-rose-500 mb-1" />
                <span className="text-xs font-bold text-gray-900">
                  {currentLanguage === 'en' ? 'Direct Impact' : 'நேரடி பலன்'}
                </span>
              </div>
              <div className="flex flex-col items-start p-3 bg-white border border-gray-100 rounded-xl shadow-xs">
                <div className="text-indigo-600 font-bold text-base mb-1">100%</div>
                <span className="text-xs font-bold text-gray-900">
                  {currentLanguage === 'en' ? 'Transparency' : 'வெளிப்படைத்தன்மை'}
                </span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                id="hero-cta-about"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/95 text-white font-semibold px-6 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <span>{currentLanguage === 'en' ? 'Read Our Mission' : 'நோக்கத்தைப் படிக்க'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-cta-join"
                onClick={() => onNavigate('join')}
                className="inline-flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold px-6 py-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer"
              >
                {currentLanguage === 'en' ? 'Connect With Us' : 'எங்களை இணைக்க'}
              </button>
            </div>
          </div>
          
          {/* Right Image Column with decorative panels */}
          <div className="lg:col-span-7 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent rounded-2xl -m-4 transform rotate-1 scale-102 -z-10"></div>
            
            {/* Main Image Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white">
              <img
                src={heroImg}
                alt="Thoothukudi District Welfare Society community impact and social welfare activities"
                className="w-full h-auto object-cover max-h-[460px] hover:scale-101 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20 shadow-md flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">
                    {currentLanguage === 'en' ? 'Empowering Local Communities' : 'உள்ளூர் மக்களின் வாழ்வாதாரம் காப்போம்'}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {currentLanguage === 'en' ? 'Rural development drive in Vilathikulam region' : 'விளாத்திகுளம் வட்டத்தில் நடைபெற்ற சமூகப் பணிகள்'}
                  </p>
                </div>
                <span className="text-[10px] font-mono bg-brand-primary text-white px-2 py-1 rounded font-bold uppercase">
                  {currentLanguage === 'en' ? 'Live Project' : 'நேரடித் திட்டம்'}
                </span>
              </div>
            </div>
            
            {/* Accent Circle floating details */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
