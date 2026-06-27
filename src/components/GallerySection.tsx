import React, { useState } from 'react';
import { Image, Eye, Compass, Heart, Users } from 'lucide-react';

interface GallerySectionProps {
  currentLanguage: 'en' | 'ta';
}

interface GalleryItem {
  id: number;
  category: 'welfare' | 'coastal' | 'heritage';
  title: string;
  titleTa: string;
  desc: string;
  descTa: string;
  url: string;
}

export default function GallerySection({ currentLanguage }: GallerySectionProps) {
  const [filter, setFilter] = useState<'all' | 'welfare' | 'coastal' | 'heritage'>('all');
  const [selectedImg, setSelectedImg] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos', labelTa: 'அனைத்தும்' },
    { id: 'welfare', label: 'Welfare Drives', labelTa: 'சமூக நலப் பணிகள்' },
    { id: 'coastal', label: 'Coastal Life', labelTa: 'கடலோரப் பகுதிகள்' },
    { id: 'heritage', label: 'District Heritage', labelTa: 'மாவட்ட பாரம்பரியம்' },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      category: 'welfare',
      title: 'Smart School Classrooms',
      titleTa: 'ஸ்மார்ட் பள்ளி வகுப்பறைகள்',
      desc: 'Modernized elementary classrooms in Kovilpatti rural areas under CSR initiatives.',
      descTa: 'கோவில்பட்டி கிராமப்புற பகுதிகளில் CSR நிதியில் மேம்படுத்தப்பட்ட நவீன வகுப்பறைகள்.',
      url: 'https://picsum.photos/seed/smartclass/600/400'
    },
    {
      id: 2,
      category: 'coastal',
      title: 'Thoothukudi Port Shipping',
      titleTa: 'தூத்துக்குடி துறைமுகம்',
      desc: 'Major cargo ship docked at V.O. Chidambaranar Deep Sea Port, a vital national trade gateway.',
      descTa: 'வ.உ.சி துறைமுகத்தில் சரக்குக் கப்பல் - நாட்டின் முக்கிய கடல்வழி வர்த்தக நுழைவாயில்.',
      url: 'https://picsum.photos/seed/vocport/600/400'
    },
    {
      id: 3,
      category: 'heritage',
      title: 'Subramania Bharati Memorial',
      titleTa: 'மகாகவி பாரதியார் மணிமண்டபம்',
      desc: 'The historic memorial house of National Poet Subramania Bharati in Ettayapuram.',
      descTa: 'எட்டயபுரத்தில் அமைந்துள்ள தேசிய கவி மகாகவி பாரதியாரின் வரலாற்று நினைவு இல்லம்.',
      url: 'https://picsum.photos/seed/bharathi/600/400'
    },
    {
      id: 4,
      category: 'welfare',
      title: 'Free Health Diagnostic Camps',
      titleTa: 'இலவச மருத்துவ பரிசோதனை முகாம்கள்',
      desc: 'Primary health checkup drive organized by the society for salt pan workers.',
      descTa: 'உப்புளத் தொழிலாளர்களுக்காகச் சங்கம் நடத்திய இலவச மருத்துவப் பரிசோதனை முகாம்.',
      url: 'https://picsum.photos/seed/medicalcamp/600/400'
    },
    {
      id: 5,
      category: 'coastal',
      title: 'Traditional Salt Production Pans',
      titleTa: 'பாரம்பரிய உப்பு உற்பத்திப் பாத்திகள்',
      desc: 'Salt workers harvesting sea crystals, contributing over 70% of Tamil Nadu\'s output.',
      descTa: 'தமிழகத்தின் 70% உப்புத் தேவையைப் பூர்த்தி செய்யும் தூத்துக்குடி உப்புளங்கள்.',
      url: 'https://picsum.photos/seed/saltpans/600/400'
    },
    {
      id: 6,
      category: 'heritage',
      title: 'Historic Tiruchendur Coast',
      titleTa: 'திருச்செந்தூர் கடற்கரை',
      desc: 'The spectacular shore temple of Lord Murugan, drawing millions of spiritual tourists.',
      descTa: 'ஆன்மீக முக்கியத்துவம் வாய்ந்த உலகப் புகழ்பெற்ற திருச்செந்தூர் சுப்பிரமணிய சுவாமி கோவில்.',
      url: 'https://picsum.photos/seed/temple/600/400'
    },
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-20 bg-linear-to-b from-slate-50 to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-2">
            {currentLanguage === 'en' ? 'Visual Footprint' : 'புகைப்படத் தொகுப்பு'}
          </h2>
          <h3 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
            {currentLanguage === 'en' ? 'Our Gallery' : 'சங்கப் புகைப்படங்கள்'}
          </h3>
          <div className="w-16 h-1 bg-brand-primary rounded-full mx-auto mt-4"></div>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const label = currentLanguage === 'en' ? cat.label : cat.labelTa;
            const isActive = filter === cat.id;
            return (
              <button
                key={cat.id}
                id={`gallery-filter-${cat.id}`}
                onClick={() => setFilter(cat.id as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:text-brand-primary hover:border-brand-primary'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const title = currentLanguage === 'en' ? item.title : item.titleTa;
            const desc = currentLanguage === 'en' ? item.desc : item.descTa;
            return (
              <div
                key={item.id}
                className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={item.url}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Eye zoom trigger icon */}
                  <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                    <button
                      id={`gallery-zoom-btn-${item.id}`}
                      onClick={() => setSelectedImg(item)}
                      className="p-3 bg-white text-brand-primary rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer"
                      title={currentLanguage === 'en' ? 'Zoom Photo' : 'பெரிதாக்குக'}
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary font-mono">
                    {item.category}
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm mt-1">
                    {title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lightbox Modal */}
        {selectedImg && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              
              {/* Close Button */}
              <button
                id="gallery-modal-close"
                onClick={() => setSelectedImg(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2.5 z-10 transition-colors focus:outline-none cursor-pointer"
                aria-label="Close modal"
              >
                <span className="font-bold text-lg leading-none block w-4 h-4 flex items-center justify-center">&times;</span>
              </button>

              <div className="aspect-video w-full bg-black">
                <img
                  src={selectedImg.url}
                  alt={currentLanguage === 'en' ? selectedImg.title : selectedImg.titleTa}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption */}
              <div className="p-6 bg-slate-900 text-slate-300">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-primary font-mono">
                  {selectedImg.category}
                </span>
                <h4 className="text-white font-serif font-bold text-lg mt-1">
                  {currentLanguage === 'en' ? selectedImg.title : selectedImg.titleTa}
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  {currentLanguage === 'en' ? selectedImg.desc : selectedImg.descTa}
                </p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
