import React from 'react';
import { CSR_BOXES, CSR_INTRO } from '../data';
import { Scale, PiggyBank, Sprout, CheckCircle2 } from 'lucide-react';

interface CsrSectionProps {
  currentLanguage: 'en' | 'ta';
}

export default function CsrSection({ currentLanguage }: CsrSectionProps) {
  const intro = CSR_INTRO;
  const boxes = CSR_BOXES;

  // Render icons corresponding to CSR themes
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Scale className="w-6 h-6 text-brand-primary" />;
      case 1:
        return <PiggyBank className="w-6 h-6 text-emerald-600" />;
      case 2:
        return <Sprout className="w-6 h-6 text-amber-600" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-brand-primary" />;
    }
  };

  // Style cards specifically
  const getBgStyle = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-blue-50/40 border-blue-100/70 hover:border-blue-200';
      case 1:
        return 'bg-emerald-50/40 border-emerald-100/70 hover:border-emerald-200';
      case 2:
        return 'bg-amber-50/40 border-amber-100/70 hover:border-amber-200';
      default:
        return 'bg-gray-50/50 border-gray-100 hover:border-gray-200';
    }
  };

  return (
    <section id="csr" className="py-20 bg-linear-to-b from-white to-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-xs font-bold text-brand-secondary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Regulatory Framework' : 'கார்ப்பரேட் சமூகப் பொறுப்பு விதிகள்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            {currentLanguage === 'en' ? intro.title : intro.titleTa}
          </h3>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
            {currentLanguage === 'en' ? intro.description : intro.descriptionTa}
          </p>
          <div className="w-20 h-1 bg-brand-secondary rounded-full mx-auto mt-6"></div>
        </div>

        {/* The Three Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {boxes.map((box, index) => {
            const title = currentLanguage === 'en' ? box.title : box.titleTa;
            const desc = currentLanguage === 'en' ? box.description : box.descriptionTa;
            const detailsList = box.details;

            return (
              <div
                key={index}
                id={`csr-box-${index}`}
                className={`flex flex-col p-8 rounded-2xl border transition-all duration-300 shadow-xs hover:shadow-md ${getBgStyle(index)}`}
              >
                {/* Header Icon & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white rounded-xl shadow-xs border border-gray-100 shrink-0">
                    {getIcon(index)}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 font-serif leading-tight">
                    {title}
                  </h4>
                </div>

                {/* Description snippet */}
                <p className="text-sm font-medium text-gray-700 mb-6 border-l-2 border-brand-primary/20 pl-3">
                  {desc}
                </p>

                {/* Bullet details - styled cleanly */}
                <ul className="space-y-3.5 mt-auto">
                  {detailsList.map((item, itemIdx) => {
                    // Highlight numbers or key phrases for visual hierarchy
                    const isCriteria = item.includes('₹') || item.includes('2%') || item.includes('Schedule VII');
                    return (
                      <li key={itemIdx} className="flex items-start gap-2.5 text-xs text-gray-600 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-secondary shrink-0"></span>
                        <span className={isCriteria ? 'font-semibold text-gray-900 bg-white/80 px-1.5 py-0.5 rounded border border-gray-100 shadow-2xs' : ''}>
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Note on Partnership */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-500 italic">
            {currentLanguage === 'en' 
              ? '*All CSR funding channeled through TDWS is strictly mapped to Schedule VII priorities with active administrative audits.' 
              : '*TDWS மூலம் பெறப்படும் அனைத்து CSR நிதிகளும் தணிக்கைக்கு உட்படுத்தப்பட்டு, சட்ட அட்டவணை VII-இன் கீழ் முன்னுரிமைப் பணிகளுக்கு மட்டுமே பயன்படுத்தப்படுகின்றன.'}
          </p>
        </div>

      </div>
    </section>
  );
}
