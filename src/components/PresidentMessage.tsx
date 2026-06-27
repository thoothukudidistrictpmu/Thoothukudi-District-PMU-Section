import React from 'react';
import { PRESIDENT_MESSAGE, OFFICIALS } from '../data';
import collectorImg from '../assets/images/vishu_mahajan_1782573097473.jpg';
import { Quote, Briefcase, Mail, Award, Landmark, UserCheck } from 'lucide-react';

interface PresidentMessageProps {
  currentLanguage: 'en' | 'ta';
}

export default function PresidentMessage({ currentLanguage }: PresidentMessageProps) {
  const data = PRESIDENT_MESSAGE;
  const messages = currentLanguage === 'en' ? data.message : data.messageTa;
  const designation = currentLanguage === 'en' ? data.designation : data.designationTa;
  
  return (
    <section id="president-message" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Leadership Guidance' : 'தலைமை வழிகாட்டுதல்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            {currentLanguage === 'en' ? 'Administrative Message' : 'நிர்வாக செய்தி'}
          </h3>
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-4"></div>
        </div>

        {/* Message Panel - Left: Text with Quote styles, Right: Collector's Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-slate-50/60 rounded-3xl p-8 sm:p-12 border border-slate-100">
          
          {/* Left Text Box */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex gap-2 text-brand-primary opacity-20">
              <Quote className="w-12 h-12 rotate-180 shrink-0" />
            </div>
            
            <h4 className="text-xl font-serif font-bold text-gray-900">
              {currentLanguage === 'en' ? data.title : data.titleTa}
            </h4>
            
            <div className="space-y-4 text-gray-600 leading-relaxed text-justify text-sm sm:text-base">
              {messages.map((p, index) => (
                <p key={index}>{p}</p>
              ))}
            </div>
            
            <div className="pt-4 border-t border-slate-200/60">
              <h5 className="font-bold text-gray-900 text-base">Shri. Vishu Mahajan, IAS</h5>
              <p className="text-xs text-brand-primary font-semibold mt-0.5">{designation}</p>
            </div>
          </div>

          {/* Right Image Box */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative">
              {/* Image Frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-2xl rotate-2 scale-102 -z-10"></div>
              
              <div className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white">
                <img
                  src={collectorImg}
                  alt="Vishu Mahajan IAS, District Collector of Thoothukudi, President TDWS"
                  className="w-full h-auto object-cover aspect-square hover:scale-101 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating label caption */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-mono font-bold tracking-wider px-4 py-1.5 rounded-full shadow-md whitespace-nowrap uppercase">
                {currentLanguage === 'en' ? 'President TDWS' : 'தலைவர் - TDWS'}
              </div>
            </div>

            {/* Extra details of the title */}
            <div className="text-center mt-8">
              <p className="text-xs font-semibold text-gray-800">Shri. Vishu Mahajan, IAS</p>
              <p className="text-[11px] text-gray-500 mt-0.5">District Collector of Thoothukudi | President TDWS</p>
            </div>
          </div>

        </div>

        {/* The 4 Office-Bearers Boxes */}
        <div>
          <div className="text-center mb-10">
            <h4 className="text-lg font-serif font-bold text-gray-900">
              {currentLanguage === 'en' ? 'Executive Committee' : 'நிர்வாகக் குழு உறுப்பினர்கள்'}
            </h4>
            <p className="text-xs text-gray-500 mt-1">
              {currentLanguage === 'en' ? 'Patrons steering community development operations' : 'சமூக நலப் பணிகளை வழிநடத்தும் மாவட்ட உயர்மட்ட அதிகாரிகள்'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFICIALS.map((official, idx) => {
              const name = currentLanguage === 'en' ? official.name : official.nameTa;
              const role = currentLanguage === 'en' ? official.role : official.roleTa;
              const desig = currentLanguage === 'en' ? official.designation : official.designationTa;

              // Render distinctive badge and icon based on role
              const getRoleIcon = (roleName: string) => {
                if (roleName.includes('President') && !roleName.includes('Vice')) {
                  return <Award className="w-5 h-5 text-amber-600" />;
                }
                if (roleName.includes('Vice')) {
                  return <UserCheck className="w-5 h-5 text-blue-600" />;
                }
                if (roleName.includes('Secretary')) {
                  return <Landmark className="w-5 h-5 text-emerald-600" />;
                }
                return <Briefcase className="w-5 h-5 text-teal-600" />;
              };

              const getRoleColor = (roleName: string) => {
                if (roleName.includes('President') && !roleName.includes('Vice')) {
                  return 'bg-amber-50 text-amber-800 border-amber-100';
                }
                if (roleName.includes('Vice')) {
                  return 'bg-blue-50 text-blue-800 border-blue-100';
                }
                if (roleName.includes('Secretary')) {
                  return 'bg-emerald-50 text-emerald-800 border-emerald-100';
                }
                return 'bg-teal-50 text-teal-800 border-teal-100';
              };

              return (
                <div
                  key={idx}
                  id={`official-box-${idx}`}
                  className="bg-white border border-gray-100 hover:border-gray-200 shadow-2xs hover:shadow-md p-6 rounded-2xl flex flex-col transition-all duration-200 text-center"
                >
                  {/* Icon */}
                  <div className="mx-auto w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 mb-4">
                    {getRoleIcon(official.role)}
                  </div>

                  {/* Name */}
                  <h5 className="font-bold text-gray-900 text-sm tracking-tight mb-1">
                    {name}
                  </h5>

                  {/* Role Badge */}
                  <span className={`mx-auto text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border mb-4 ${getRoleColor(official.role)}`}>
                    {role}
                  </span>

                  {/* Designation */}
                  <p className="text-xs text-gray-500 leading-normal mt-auto border-t border-gray-100/60 pt-3">
                    {desig}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
