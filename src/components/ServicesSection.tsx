import React from 'react';
import { SERVICES_BOXES, SERVICES_INTRO } from '../data';
import { GraduationCap, HeartPulse, Sprout } from 'lucide-react';

interface ServicesSectionProps {
  currentLanguage: 'en' | 'ta';
}

export default function ServicesSection({ currentLanguage }: ServicesSectionProps) {
  const intro = SERVICES_INTRO;
  const boxes = SERVICES_BOXES;

  // Map icon strings to actual Lucide components
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-8 h-8 text-blue-600" />;
      case 'HeartPulse':
        return <HeartPulse className="w-8 h-8 text-rose-600" />;
      case 'Sprout':
        return <Sprout className="w-8 h-8 text-emerald-600" />;
      default:
        return <GraduationCap className="w-8 h-8 text-brand-primary" />;
    }
  };

  // Border and accent styling
  const getStyles = (id: string) => {
    switch (id) {
      case 'education':
        return {
          wrapper: 'border-blue-100 hover:border-blue-300 bg-blue-50/10 hover:bg-blue-50/20',
          badge: 'bg-blue-50 text-blue-700 border-blue-100'
        };
      case 'health':
        return {
          wrapper: 'border-rose-100 hover:border-rose-300 bg-rose-50/10 hover:bg-rose-50/20',
          badge: 'bg-rose-50 text-rose-700 border-rose-100'
        };
      case 'agriculture':
        return {
          wrapper: 'border-emerald-100 hover:border-emerald-300 bg-emerald-50/10 hover:bg-emerald-50/20',
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-100'
        };
      default:
        return {
          wrapper: 'border-gray-100 hover:border-gray-300 bg-gray-50/10',
          badge: 'bg-gray-50 text-gray-700'
        };
    }
  };

  return (
    <section id="services" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Core Support Programs' : 'முக்கிய உதவிகள்'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl mb-4">
            {currentLanguage === 'en' ? intro.title : intro.titleTa}
          </h3>
          
          {/* Requested Humanist Quote */}
          <div className="relative mt-6 inline-block">
            <span className="absolute -top-6 -left-8 text-6xl text-brand-primary/10 font-serif">“</span>
            <blockquote className="text-xl sm:text-2xl font-serif italic text-brand-primary font-medium px-4">
              {currentLanguage === 'en' ? intro.quote : intro.quoteTa}
            </blockquote>
            <span className="absolute -bottom-10 -right-8 text-6xl text-brand-primary/10 font-serif">”</span>
          </div>
          
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-12"></div>
        </div>

        {/* The Three Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
          {boxes.map((box) => {
            const title = currentLanguage === 'en' ? box.title : box.titleTa;
            const desc = currentLanguage === 'en' ? box.description : box.descriptionTa;
            const style = getStyles(box.id);

            return (
              <div
                key={box.id}
                id={`service-box-${box.id}`}
                className={`flex flex-col p-8 rounded-2xl border transition-all duration-300 shadow-2xs hover:shadow-md hover:-translate-y-1 ${style.wrapper}`}
              >
                {/* Icon container */}
                <div className="w-14 h-14 rounded-xl bg-white border border-gray-50 shadow-xs flex items-center justify-center mb-6">
                  {renderIcon(box.iconName)}
                </div>

                {/* Service Title */}
                <h4 className="text-lg font-bold text-gray-900 mb-4 font-serif">
                  {title}
                </h4>

                {/* Description - strictly around 30 words of high quality */}
                <p className="text-sm text-gray-600 leading-relaxed text-justify mb-6">
                  {desc}
                </p>

                {/* Footer status link */}
                <div className="mt-auto pt-4 border-t border-gray-100/50 flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded ${style.badge}`}>
                    {currentLanguage === 'en' ? 'Active Focus' : 'செயலில் உள்ள பணி'}
                  </span>
                  <span className="text-xs text-brand-primary font-semibold hover:underline cursor-pointer">
                    {currentLanguage === 'en' ? 'Learn More →' : 'மேலும் அறிய →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
