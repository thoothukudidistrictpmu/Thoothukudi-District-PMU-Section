import React, { useState } from 'react';
import { DISTRICT_PROFILE, DISTRICT_TALUKS } from '../data';
import { MapPin, Info, Anchor, Landmark, ShieldCheck } from 'lucide-react';

interface DistrictProfileProps {
  currentLanguage: 'en' | 'ta';
}

export default function DistrictProfile({ currentLanguage }: DistrictProfileProps) {
  const paragraphs = currentLanguage === 'en' ? DISTRICT_PROFILE.paragraphs : DISTRICT_PROFILE.paragraphsTa;
  const title = currentLanguage === 'en' ? DISTRICT_PROFILE.title : DISTRICT_PROFILE.titleTa;
  
  // State to hold the currently selected Taluk on the interactive map
  const [selectedTalukId, setSelectedTalukId] = useState<string>('thoothukudi');
  
  const selectedTaluk = DISTRICT_TALUKS.find(t => t.id === selectedTalukId) || DISTRICT_TALUKS[0];

  // Simple geometric coordinate mock for a beautiful, hand-drawn responsive SVG map representing Thoothukudi District
  // Thoothukudi has Kovilpatti/Vilathikulam in north, Srivaikuntam/Sathankulam/Tiruchendur in south, Thoothukudi on eastern coast.
  const talukMapData = [
    { id: 'vilathikulam', cx: 65, cy: 18, r: 20, color: 'fill-sky-100 stroke-sky-400 hover:fill-sky-200' },
    { id: 'kovilpatti', cx: 30, cy: 22, r: 18, color: 'fill-blue-100 stroke-blue-400 hover:fill-blue-200' },
    { id: 'ettayapuram', cx: 48, cy: 28, r: 16, color: 'fill-teal-100 stroke-teal-400 hover:fill-teal-200' },
    { id: 'ottapidaram', cx: 40, cy: 48, r: 22, color: 'fill-cyan-100 stroke-cyan-400 hover:fill-cyan-200' },
    { id: 'thoothukudi', cx: 72, cy: 55, r: 24, color: 'fill-brand-primary/20 stroke-brand-primary hover:fill-brand-primary/30' },
    { id: 'srivaikuntam', cx: 44, cy: 68, r: 19, color: 'fill-emerald-100 stroke-emerald-400 hover:fill-emerald-200' },
    { id: 'tiruchendur', cx: 68, cy: 80, r: 21, color: 'fill-indigo-100 stroke-indigo-400 hover:fill-indigo-200' },
    { id: 'sathankulam', cx: 32, cy: 85, r: 17, color: 'fill-purple-100 stroke-purple-400 hover:fill-purple-200' },
  ];

  return (
    <section id="district-profile" className="py-20 bg-linear-to-b from-gray-50 to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Geographical & Cultural Demographics' : 'புவியியல் மற்றும் கலாச்சார தகவல்கள்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            {title}
          </h3>
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-4"></div>
        </div>

        {/* Layout Grid: Left Map Dashboard, Right Text Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Interactive SVG Map and Taluk Detail Box */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Anchor className="w-5 h-5 text-brand-primary" />
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                    {currentLanguage === 'en' ? 'Interactive District Map' : 'ஊடாடும் மாவட்ட வரைபடம்'}
                  </h4>
                </div>
                <span className="text-[10px] font-mono bg-sky-100 text-brand-primary px-2 py-0.5 rounded-full font-bold">
                  {currentLanguage === 'en' ? 'Click Taluks' : 'வட்டங்களைத் தேர்ந்தெடுக்கவும்'}
                </span>
              </div>

              {/* Map Canvas */}
              <div className="relative w-full aspect-square max-h-[340px] bg-linear-to-tr from-slate-50 to-blue-50/20 rounded-xl border border-gray-100 overflow-hidden flex items-center justify-center">
                
                {/* Simulated Coastline SVG backplate */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
                  {/* Coastal ocean shading */}
                  <path d="M 85,0 Q 60,35 80,60 T 95,100 L 100,100 L 100,0 Z" fill="#e0f2fe" />
                  <path d="M 85,0 Q 60,35 80,60 T 95,100" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="3,3" />
                  <text x="88" y="40" fill="#0369a1" fontSize="4" fontWeight="bold" className="tracking-widest rotate-90">GULF OF MANNAR</text>
                </svg>

                {/* Main Interactive Map SVG */}
                <svg viewBox="0 0 100 100" className="w-11/12 h-11/12 drop-shadow-md relative z-10">
                  {/* Map Connections / Boundaries */}
                  <line x1="30" y1="22" x2="48" y2="28" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="48" y1="28" x2="65" y2="18" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="30" y1="22" x2="40" y2="48" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="48" y1="28" x2="40" y2="48" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="40" y1="48" x2="72" y2="55" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="40" y1="48" x2="44" y2="68" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="72" y1="55" x2="68" y2="80" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="44" y1="68" x2="68" y2="80" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="44" y1="68" x2="32" y2="85" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="32" y1="85" x2="68" y2="80" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />

                  {/* Render Taluk Nodes */}
                  {talukMapData.map((t) => {
                    const talukRaw = DISTRICT_TALUKS.find(item => item.id === t.id);
                    const isSelected = selectedTalukId === t.id;
                    return (
                      <g 
                        key={t.id} 
                        className="cursor-pointer group" 
                        onClick={() => setSelectedTalukId(t.id)}
                      >
                        <circle
                          cx={t.cx}
                          cy={t.cy}
                          r={t.r}
                          className={`transition-all duration-300 stroke-2 ${t.color} ${
                            isSelected 
                              ? 'fill-brand-primary stroke-brand-primary scale-105 shadow-lg' 
                              : ''
                          }`}
                        />
                        {/* Text labels */}
                        <text
                          x={t.cx}
                          y={t.cy + 1}
                          textAnchor="middle"
                          className={`text-[3.5px] font-bold select-none pointer-events-none transition-colors duration-200 ${
                            isSelected ? 'fill-white' : 'fill-gray-800 group-hover:fill-brand-primary'
                          }`}
                        >
                          {currentLanguage === 'en' ? talukRaw?.name : talukRaw?.nameTa}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Selected Taluk Detail Panel */}
              <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-4 items-start">
                <div className="p-2.5 bg-white border border-gray-100 rounded-lg shrink-0 text-brand-primary shadow-2xs">
                  <Landmark className="w-5 h-5 text-brand-primary" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h5 className="font-bold text-gray-900 text-sm">
                      {currentLanguage === 'en' ? selectedTaluk.name : selectedTaluk.nameTa}
                    </h5>
                    <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.25 rounded">
                      {selectedTaluk.highlight}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed text-justify">
                    {currentLanguage === 'en' ? selectedTaluk.description : selectedTaluk.descriptionTa}
                  </p>
                  <div className="flex gap-4 pt-1.5 text-[10px] font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-secondary" />
                      {currentLanguage === 'en' 
                        ? `CSR Projects: ${selectedTaluk.projectsCount}` 
                        : `திட்டங்கள் எண்ணிக்கை: ${selectedTaluk.projectsCount}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Paragraphs and Information */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-6 text-gray-700">
              {paragraphs.map((p, index) => (
                <p 
                  key={index} 
                  className="text-base text-gray-600 leading-relaxed text-justify first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-brand-primary first-letter:mr-2 first-letter:float-left"
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Quick stats grid for District */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100 text-center">
              <div>
                <span className="block text-2xl font-bold text-gray-900">4,621</span>
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  {currentLanguage === 'en' ? 'Area (sq.km)' : 'பரப்பளவு (ச.கிமீ)'}
                </span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-gray-900">1.75M</span>
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  {currentLanguage === 'en' ? 'Population' : 'மக்கள் தொகை'}
                </span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-gray-900">81.2%</span>
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  {currentLanguage === 'en' ? 'Literacy Rate' : 'கல்வியறிவு விகிதம்'}
                </span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-gray-900">70%+</span>
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  {currentLanguage === 'en' ? 'Salt Output' : 'உப்பு உற்பத்தி'}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
