import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Info, BookOpen, Map, Landmark, Activity, 
  Award, Anchor, Waves, Sun, GraduationCap, ChevronRight,
  TrendingUp, Users, Building, ShieldCheck, HelpCircle, Briefcase
} from 'lucide-react';

interface ThoothukudiDetailsPageProps {
  currentLanguage: 'en' | 'ta';
  onBack: () => void;
}

type DetailTab = 'overview' | 'history' | 'taluks' | 'economy' | 'admin';

export default function ThoothukudiDetailsPage({ currentLanguage, onBack }: ThoothukudiDetailsPageProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  // Sub-navigation menu items for the dedicated About Us view
  const navItems = [
    { id: 'overview', label: 'Overview & Profile', labelTa: 'பொது விவரம்', icon: Info },
    { id: 'history', label: 'Historical Heritage', labelTa: 'வரலாற்றுச் சிறப்பு', icon: BookOpen },
    { id: 'taluks', label: '8 District Taluks', labelTa: '8 மாவட்ட வட்டங்கள்', icon: Map },
    { id: 'economy', label: 'Economy & Salt Pans', labelTa: 'பொருளாதாரம் & உப்புளங்கள்', icon: Activity },
    { id: 'admin', label: 'Administrative Info', labelTa: 'நிர்வாகக் கட்டமைப்பு', icon: Landmark },
  ];

  const handleTabChange = (tabId: DetailTab) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="thoothukudi-details-page" className="bg-slate-50 min-h-screen pb-16">
      {/* Mini Breadcrumb & Return Navigation */}
      <div className="bg-white border-b border-gray-100 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 font-medium">
            <button 
              id="breadcrumb-back-btn"
              onClick={onBack}
              className="hover:text-brand-primary transition-colors cursor-pointer"
            >
              {currentLanguage === 'en' ? 'Home' : 'முகப்பு'}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-900 font-semibold">
              {currentLanguage === 'en' ? 'About Thoothukudi' : 'தூத்துக்குடி பற்றி'}
            </span>
          </div>

          <button
            id="back-to-home-btn"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm hover:bg-brand-primary/95 transition-all cursor-pointer w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            {currentLanguage === 'en' ? 'Back to Main Portal' : 'முதன்மை பக்கத்திற்குத் திரும்புக'}
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-gradient-to-r from-brand-primary via-blue-900 to-brand-secondary rounded-2xl p-6 sm:p-10 text-white shadow-md relative overflow-hidden">
          {/* Subtle background graphics */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl transform translate-x-20 -translate-y-20"></div>
          <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-3">
              {currentLanguage === 'en' ? 'District Executive Encyclopedia' : 'மாவட்ட கலைக்களஞ்சியம்'}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight">
              {currentLanguage === 'en' ? 'Pearl City of India' : 'இந்தியாவின் முத்து நகரம்'}
            </h2>
            <p className="text-base sm:text-lg text-blue-100 mt-3 font-sans leading-relaxed">
              {currentLanguage === 'en' ? (
                'Explore the comprehensive socio-economic details, historic national heroes, 8 taluks profile, and strategic coastal assets of Thoothukudi District.'
              ) : (
                'தூத்துக்குடி மாவட்டத்தின் விரிவான சமூக-பொருளாதார விபரங்கள், வரலாற்றுச் சிறப்புமிக்க தேசியத் தலைவர்கள், 8 வட்டங்கள் மற்றும் கடலோர வளங்கள் பற்றிய முழுத் தொகுப்பை இங்கு அறியலாம்.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Main Container Layout with Custom Side/Top Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Navigation: The "different navigation" requested by user */}
          <div className="lg:col-span-3 bg-white border border-gray-100 rounded-xl p-4 shadow-xs sticky top-28 z-20">
            <p className="text-[11px] font-bold text-gray-400 tracking-wider uppercase px-3 mb-3">
              {currentLanguage === 'en' ? 'DOCUMENT SECTIONS' : 'ஆவணப் பிரிவுகள்'}
            </p>
            <div className="space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`subnav-link-${item.id}`}
                    onClick={() => handleTabChange(item.id as DetailTab)}
                    className={`w-full flex items-center gap-3 px-3 py-3 text-xs sm:text-sm font-medium rounded-lg transition-all text-left cursor-pointer ${
                      isActive
                        ? 'bg-brand-primary text-white shadow-xs font-semibold'
                        : 'text-gray-600 hover:text-brand-primary hover:bg-slate-50'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    <span>{currentLanguage === 'en' ? item.label : item.labelTa}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100/50">
                <p className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">
                  {currentLanguage === 'en' ? 'Welfare Society patronage' : 'மாவட்ட நலச் சங்கம்'}
                </p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {currentLanguage === 'en' ? (
                    'These records are curated by the PMU cell under the patronage of the District Administration.'
                  ) : (
                    'மாவட்ட நிர்வாகத்தின் கீழ் இயங்கும் திட்ட மேலாண்மை அலகு (PMU) மூலம் இந்தத் தகவல்கள் சேகரிக்கப்பட்டுள்ளன.'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Content panel */}
          <div className="lg:col-span-9 bg-white border border-gray-100 rounded-xl p-6 sm:p-8 shadow-xs">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* TAB 1: OVERVIEW & PROFILE */}
              {activeTab === 'overview' && (
                <div id="tab-content-overview" className="space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                      <Anchor className="text-brand-primary w-6 h-6" />
                      {currentLanguage === 'en' ? 'Overview & Geographical Profile' : 'பொது மற்றும் புவியியல் விவரம்'}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-justify">
                    {currentLanguage === 'en' ? (
                      'Thoothukudi, also popularly designated as Tuticorin, is a vibrant maritime district situated at the southeastern tip of the Indian peninsula in Tamil Nadu. Adorned along the pristine Gulf of Mannar, it is famously known as the "Pearl City" (முத்துநகரம்) owing to its ancient, globally celebrated pearl diving tradition dating back thousands of years. Today, it acts as the primary industrial gateway of southern Tamil Nadu, linking maritime shipping corridors across the Indian Ocean to the domestic mainland.'
                    ) : (
                      'தூத்துக்குடி அல்லது "முத்துநகரம்" என்று அன்போடு அழைக்கப்படும் இந்த வரலாற்றுச் சிறப்புமிக்க மாவட்டம், தமிழகத்தின் தென்கிழக்கு எல்லையில் மன்னார் வளைகுடா பகுதியில் அமைந்துள்ளது. பழங்காலம் தொட்டே முத்து குளிக்கும் தொழிலுக்கு உலகப் புகழ்பெற்ற இப்பகுதி, தற்போது தென் தமிழகத்தின் மிக முக்கியமான கடல்வழித் தொழில்துறை நுழைவாயிலாகத் திகழ்கிறது. இந்தியப் பெருங்கடல் பகுதியில் உள்ள சர்வதேச கப்பல் போக்குவரத்துப் பாதைகளை இந்தியாவின் பிற மாநிலங்களோடு இணைக்கும் கேந்திரிய மையமாக இது விளங்குகிறது.'
                    )}
                  </p>

                  {/* Fact Sheet Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                      <span className="text-xs text-gray-400 font-mono block uppercase">
                        {currentLanguage === 'en' ? 'District Area' : 'வட்டாரப் பரப்பு'}
                      </span>
                      <span className="text-lg font-bold text-gray-900 mt-1 block">4,745 sq. km</span>
                      <span className="text-xs text-gray-500 mt-0.5 block">
                        {currentLanguage === 'en' ? 'Expansive drylands & coast' : 'பரந்த நிலப்பரப்பு'}
                      </span>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                      <span className="text-xs text-gray-400 font-mono block uppercase">
                        {currentLanguage === 'en' ? 'Coastline length' : 'கடற்கரை நீளம்'}
                      </span>
                      <span className="text-lg font-bold text-gray-900 mt-1 block">163.5 km</span>
                      <span className="text-xs text-gray-500 mt-0.5 block">
                        {currentLanguage === 'en' ? 'Sustaining fishing villages' : 'மீன்பிடி கிராமங்களை தாங்குகிறது'}
                      </span>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                      <span className="text-xs text-gray-400 font-mono block uppercase">
                        {currentLanguage === 'en' ? 'Literacy Rate' : 'கல்வி அறிவு விகிதம்'}
                      </span>
                      <span className="text-lg font-bold text-gray-900 mt-1 block">86.2%</span>
                      <span className="text-xs text-gray-500 mt-0.5 block">
                        {currentLanguage === 'en' ? 'Significantly above India average' : 'தேசிய சராசரியை விட அதிகம்'}
                      </span>
                    </div>
                  </div>

                  {/* Geographical details */}
                  <div className="bg-emerald-50/40 rounded-xl p-5 border border-emerald-100/50 mt-6">
                    <h4 className="text-sm font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
                      <Sun className="w-4.5 h-4.5 text-emerald-600" />
                      {currentLanguage === 'en' ? 'Climate & Topography' : 'காலநிலை மற்றும் நிலப்பரப்பு'}
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed text-justify">
                      {currentLanguage === 'en' ? (
                        'The district is characterized by an arid tropical climate with relatively low annual rainfall, which is exceptionally conducive to salt pan crystallization. The land is primarily flat plains consisting of rich black cotton soils in the northern regions (Kvilpatti, Vilathikulam) and alluvial red sands closer to the coastal rim. The Thamirabarani River flows through the southern heartlands, forming a highly fertile agricultural delta in Srivaikuntam.'
                      ) : (
                        'தூத்துக்குடி மாவட்டம் வறண்ட வெப்பமண்டலக் காலநிலையைக் கொண்டுள்ளது, இது உப்பு படிகமாக்கலுக்கு மிகவும் சாதகமானது. வடக்குப் பகுதிகள் (கோவில்பட்டி, விளாத்திகுளம்) கரிசல் மண் நிலங்களாகவும், தெற்குப் பகுதிகள் செம்மண் மற்றும் வண்டல் மண் நிலங்களாகவும் உள்ளன. தாமிரபரணி ஆறு மாவட்டத்தின் தெற்குப் பகுதியில் பாய்ந்து ஸ்ரீவைகுண்டம் பகுதியில் பசுமையான விவசாயக் கழிமுகத்தை உருவாக்குகிறது.'
                      )}
                    </p>
                  </div>

                  {/* Ecological Context */}
                  <div className="bg-sky-50/40 rounded-xl p-5 border border-sky-100/50">
                    <h4 className="text-sm font-bold text-sky-900 flex items-center gap-1.5 mb-2">
                      <Waves className="w-4.5 h-4.5 text-sky-600" />
                      {currentLanguage === 'en' ? 'Gulf of Mannar Biosphere Reserve' : 'மன்னார் வளைகுடா உயிர்க்கோளக் காப்பகம்'}
                    </h4>
                    <p className="text-xs sm:text-sm text-sky-800 leading-relaxed text-justify">
                      {currentLanguage === 'en' ? (
                        'Thoothukudi coastal waters lie adjacent to the Gulf of Mannar Marine National Park, which comprises 21 islands harboring unique coral reefs, sea cows (Dugong), and abundant fish resources. The welfare society actively aligns with administrative guidelines to support green coastal protection programs and support environment-friendly fishing practices.'
                      ) : (
                        'தூத்துக்குடியின் கடற்பகுதி 21 தீவுகளைக் கொண்ட மன்னார் வளைகுடா கடல் தேசியப் பூங்காவின் அருகில் அமைந்துள்ளது. இது அரிய பவளப்பாறைகள், கடல் பசு (துகோங்) மற்றும் அபூர்வ கடல்வாழ் உயிரினங்களின் புகலிடமாகும். சுற்றுச்சூழல் பாதுகாப்பு மற்றும் மாசற்ற மீன்பிடி முறைகளை மேம்படுத்த மாவட்ட நலச் சங்கம் பல்வேறு பணிகளை மேற்கொள்கிறது.'
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 2: HISTORICAL HERITAGE */}
              {activeTab === 'history' && (
                <div id="tab-content-history" className="space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                      <Landmark className="text-brand-primary w-6 h-6" />
                      {currentLanguage === 'en' ? 'Historical Heritage & Freedom Icons' : 'வரலாறு மற்றும் சுதந்திரப் போராட்டத் தூண்கள்'}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    {currentLanguage === 'en' ? (
                      'Thoothukudi was a major seaport of the Pandyan kingdom, heavily referenced in Greek and Roman logs as a center of fine pearl trade. During the Indian Independence Movement, the district earned a heroic stature as a crucible of anti-colonial resistance led by legendary freedom fighters who sacrificed their lives to challenge British rule.'
                    ) : (
                      'தூத்துக்குடி பண்டைய பாண்டியப் பேரரசின் முக்கியத் துறைமுகமாக விளங்கியது. உலகத்தரம் வாய்ந்த முத்துக்களைப் பெற கிரேக்கர்களும் ரோமானியர்களும் இங்கு கடல்வழி வணிகம் செய்துள்ளனர். இந்திய சுதந்திரப் போராட்ட வரலாற்றில், ஆங்கிலேய ஆதிக்கத்தை எதிர்த்து வீரத்துடன் போரிட்ட பல சுதந்திரப் போராட்ட வீரர்களைத் தந்தது இம் மண்ணின் பெருமையாகும்.'
                    )}
                  </p>

                  {/* 3 Prominent Historical Figures Cards */}
                  <div className="space-y-4 mt-6">
                    {/* VOC Card */}
                    <div className="p-5 bg-gradient-to-r from-blue-50 to-white rounded-xl border border-blue-100 flex flex-col md:flex-row gap-4 items-start">
                      <div className="p-3 bg-brand-primary text-white rounded-xl shrink-0 font-bold font-mono text-center">
                        VOC
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900">
                          {currentLanguage === 'en' ? 'V. O. Chidambaranar (Kappalottiya Thamizhan)' : 'வ. உ. சிதம்பரனார் (கப்பலோட்டிய தமிழன்)'}
                        </h4>
                        <p className="text-xs text-brand-primary font-semibold mt-0.5">
                          {currentLanguage === 'en' ? 'Born: Ottapidaram, Thoothukudi (1872 - 1936)' : 'பிறப்பு: ஒட்டப்பிடாரம், தூத்துக்குடி (1872 - 1936)'}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                          {currentLanguage === 'en' ? (
                            'A visionary patriot who founded the Swadeshi Steam Navigation Company in 1906, challenging the British maritime monopoly. For his courageous swadeshi rebellion, he was sentenced to harsh double-life imprisonment, enduring hard labor in prison, and is revered as the pioneer of Indian Swadeshi shipping.'
                          ) : (
                            '1906-இல் ஆங்கிலேயரின் கடல்சார் ஏகபோகத்திற்கு முற்றுப்புள்ளி வைக்கும் வகையில் சுதேசி நாவாய்ச் சங்கத்தைத் தொடங்கி சொந்தமாக கப்பல் ஓட்டிய மாபெரும் தேசபக்தர். இதற்காக ஆங்கிலேய அரசால் இரட்டை ஆயுள் தண்டனை விதிக்கப்பட்டு கோயம்புத்தூர் சிறையில் செக்கிழுத்தார்.'
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Subramania Bharati Card */}
                    <div className="p-5 bg-gradient-to-r from-amber-50/60 to-white rounded-xl border border-amber-100 flex flex-col md:flex-row gap-4 items-start">
                      <div className="p-3 bg-amber-500 text-white rounded-xl shrink-0 font-bold font-mono text-center">
                        MB
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900">
                          {currentLanguage === 'en' ? 'Mahakavi Subramania Bharati' : 'மகாகவி சுப்பிரமணிய பாரதியார்'}
                        </h4>
                        <p className="text-xs text-amber-700 font-semibold mt-0.5">
                          {currentLanguage === 'en' ? 'Born: Ettayapuram, Thoothukudi (1882 - 1921)' : 'பிறப்பு: எட்டயபுரம், தூத்துக்குடி (1882 - 1921)'}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                          {currentLanguage === 'en' ? (
                            'The immortal nationalist poet, writer, and social reformer who revolutionized Tamil literature and ignited intense patriotic fervor across South India. His fiery songs on freedom, equality, and women\'s liberation continue to inspire generations.'
                          ) : (
                            'தேசிய உணர்வைத் தன் கனல் தெறிக்கும் கவிதைகளால் தமிழ் நெஞ்சங்களில் விதைத்த புரட்சிக் கவிஞர். தமிழ் இலக்கியத்தின் புதிய சகாப்தத்தை உருவாக்கியவர்; பெண் உரிமை, சாதி ஒழிப்பு மற்றும் சுதந்திர வேட்கையைத் தூண்டியவர்.'
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Kattabomman Card */}
                    <div className="p-5 bg-gradient-to-r from-rose-50 to-white rounded-xl border border-rose-100 flex flex-col md:flex-row gap-4 items-start">
                      <div className="p-3 bg-rose-600 text-white rounded-xl shrink-0 font-bold font-mono text-center">
                        VPK
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900">
                          {currentLanguage === 'en' ? 'Veerapandiya Kattabomman' : 'வீரபாண்டிய கட்டபொம்மன்'}
                        </h4>
                        <p className="text-xs text-rose-700 font-semibold mt-0.5">
                          {currentLanguage === 'en' ? 'Fortress: Panchalankurichi, Ottapidaram (1760 - 1799)' : 'கோட்டை: பாஞ்சாலங்குறிச்சி, ஒட்டப்பிடாரம் (1760 - 1799)'}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                          {currentLanguage === 'en' ? (
                            'The legendary Palayakkarar (chieftain) of Panchalankurichi who flatly refused to pay tax or yield sovereignty to the British East India Company. He fought valiantly, was captured through betrayal, and went to the gallows at Kayathar in 1799, immortalized in regional folklore as an emblem of ultimate courage.'
                          ) : (
                            'ஆங்கிலேயக் கிழக்கிந்திய நிறுவனத்தின் வரி வசூலிப்பை எதிர்த்துப் போரிட்ட பாஞ்சாலங்குறிச்சியின் வீரமிக்க பாளையக்காரர். துரோகத்தால் பிடிக்கப்பட்டு 1799-ஆம் ஆண்டு கயத்தாரில் தூக்கிலிடப்பட்டார். இவரது வீரமே இந்திய சுதந்திரப் போராட்டத்தின் முதல் முழக்கம்.'
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: 8 DISTRICT TALUKS */}
              {activeTab === 'taluks' && (
                <div id="tab-content-taluks" className="space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                      <Map className="text-brand-primary w-6 h-6" />
                      {currentLanguage === 'en' ? 'The 8 Revenue Taluks of Thoothukudi' : 'தூத்துக்குடியின் 8 வருவாய் வட்டங்கள்'}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 font-mono">
                      {currentLanguage === 'en' ? 'Detailed administration blocks mapped with focal priorities' : 'வளர்ச்சி இலக்குகளுடன் கூடிய வட்டாரப் பகுப்பாய்வு'}
                    </p>
                  </div>

                  {/* Comprehensive 8 Taluks Bento Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Taluk 1: Thoothukudi */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'District Capital' : 'தலைநகரம்'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #1</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Thoothukudi' : 'தூத்துக்குடி'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Host to V.O. Chidambaranar Port, sprawling marine salt pans, thermal power plants, petrochemical units, and dense urban commercial activity.'
                        ) : (
                          'வ.உ.சிதம்பரனார் துறைமுகம், பரந்து விரிந்த உப்புளங்கள், அனல் மின் நிலையங்கள் மற்றும் வணிக நிறுவனங்களைக் கொண்ட மாவட்டத்தின் முதன்மைப் பகுதி.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-brand-primary font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Marine & Port Development' : 'துறைமுக மேம்பாடு'}</span>
                      </div>
                    </div>

                    {/* Taluk 2: Tiruchendur */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Spiritual & Coast' : 'ஆன்மீகம் & கடல்'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #2</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Tiruchendur' : 'திருச்செந்தூர்'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Renowned coastal town housing the ancient beachside Subramanyaswamy Murugan Temple, drawing millions of pilgrims annually.'
                        ) : (
                          'அலைவாய்க்கரையில் கம்பீரமாக வீற்றிருக்கும் அருள்மிகு சுப்பிரமணிய சுவாமி திருக்கோவிலைக் கொண்ட புகழ்பெற்ற சுற்றுலா மற்றும் ஆன்மீகத் திருத்தலம்.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-amber-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Sanitation & Pilgrim Services' : 'சுற்றுலா & தூய்மைப் பணிகள்'}</span>
                      </div>
                    </div>

                    {/* Taluk 3: Kovilpatti */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Industrial Hub' : 'தொழில்துறை நகரம்'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #3</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Kovilpatti' : 'கோவில்பட்டி'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Famous for match factories, safety firecrackers, spinning mills, and the GI-tagged Kovilpatti Peanut Candy (Kadalai Mittai).'
                        ) : (
                          'தீப்பெட்டித் தொழிற்சாலைகள், நூற்பு ஆலைகள் மற்றும் புவிசார் குறியீடு (GI Tag) பெற்ற கோவில்பட்டி கடலை மிட்டாய்க்கு உலகப் புகழ்பெற்ற பகுதி.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-purple-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Labor Welfare & Small Industry' : 'தொழிலாளர் நலன்'}</span>
                      </div>
                    </div>

                    {/* Taluk 4: Srivaikuntam */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Fertile Delta' : 'வளமார்ந்த பகுதி'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #4</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Srivaikuntam' : 'ஸ்ரீவைகுண்டம்'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'A green agrarian heartland irrigated by the Thamirabarani River, producing heavy yields of rice and high-grade bananas.'
                        ) : (
                          'தாமிரபரணி ஆற்றின் பாசனத்தால் செழித்தோங்கும் நெல் மற்றும் வாழை விவசாயப் பகுதிகள் கொண்ட மாவட்டத்தின் தானியக் களஞ்சியம்.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-emerald-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Agrarian Water Stewardship' : 'விவசாய நீர் மேலாண்மை'}</span>
                      </div>
                    </div>

                    {/* Taluk 5: Vilathikulam */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-rose-100 text-rose-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Dryland Agriculture' : 'வறண்ட நில விவசாயம்'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #5</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Vilathikulam' : 'விளாத்திகுளம்'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Focal center for dryland cultivation, highly acclaimed for spicy Gundu Red Chilies, and traditional cotton weavers.'
                        ) : (
                          'புகழ்பெற்ற குண்டு மிளகாய் விவசாயம், பயறு வகைகள் பயிரிடுதல் மற்றும் கைத்தறி நெசவு நிறைந்த வறண்ட நிலப்பகுதி.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-rose-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Dryland Farm Check-Dams' : 'வறண்ட நில நீர்ப்பாசனம்'}</span>
                      </div>
                    </div>

                    {/* Taluk 6: Ottapidaram */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Freedom Legacy' : 'வரலாற்று மண்'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #6</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Ottapidaram' : 'ஒட்டப்பிடாரம்'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Birthplace of national icons VOC and Kattabomman (Panchalankurichi). Mostly rain-fed farming and livestock.'
                        ) : (
                          'தேசபக்தர் வ.உ.சிதம்பரனார் பிறந்த வரலாற்று பூமி. பாஞ்சாலங்குறிச்சிக் கோட்டை இங்கு அமைந்துள்ளது; கால்நடை வளர்ப்பு முக்கிய தொழில்.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-indigo-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Historic Tourism & Cattle-care' : 'வரலாற்றுச் சுற்றுலா'}</span>
                      </div>
                    </div>

                    {/* Taluk 7: Ettayapuram */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-teal-100 text-teal-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Literary Center' : 'இலக்கிய பூமி'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #7</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Ettayapuram' : 'எட்டயபுரம்'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Birthplace of Mahakavi Subramania Bharati. Home to the historic Ettayapuram Palace, and rich handloom clusters.'
                        ) : (
                          'மகாகவி பாரதியார் பிறந்த இலக்கிய பூமி. வரலாற்றுச் சிறப்புமிக்க எட்டயபுரம் அரண்மனை மற்றும் கைத்தறி நெசவாளர்கள் நிறைந்தது.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-teal-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Handloom & Youth Empowerment' : 'கைத்தறி நெசவு ஆதரவு'}</span>
                      </div>
                    </div>

                    {/* Taluk 8: Sathankulam */}
                    <div className="p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2.5 py-0.5 bg-sky-100 text-sky-800 text-[10px] font-bold uppercase rounded-md">
                          {currentLanguage === 'en' ? 'Palmyra Products' : 'பனைத் தொழில்'}
                        </span>
                        <span className="text-xs font-mono text-gray-400 font-bold">Taluk #8</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 mt-1">
                        {currentLanguage === 'en' ? 'Sathankulam' : 'சாத்தான்குளம்'}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'A vital commercial trading center renowned for palmyra trees, organic jaggery (Karuppatti) extraction, and rural crafts.'
                        ) : (
                          'பனைமரங்கள், சுவைமிக்க பனங்கருப்பட்டி தயாரிப்பு மற்றும் கிராமப்புற கைவினைக் கலைகளுக்குப் புகழ்பெற்ற வணிக மையம்.'
                        )}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-sky-700 font-bold">
                        <span>🎯 {currentLanguage === 'en' ? 'Palmyra Craft Artisans' : 'பனைத் தொழிலாளர் வாழ்வாதாரம்'}</span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 4: ECONOMY & SALT PANS */}
              {activeTab === 'economy' && (
                <div id="tab-content-economy" className="space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                      <Activity className="text-brand-primary w-6 h-6" />
                      {currentLanguage === 'en' ? 'Industrial Economy & Salt Production' : 'தொழில்துறை மற்றும் உப்புத் தொழில் வளங்கள்'}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-justify">
                    {currentLanguage === 'en' ? (
                      'Thoothukudi is an industrial giant in Tamil Nadu, driven by its powerhouse shipping gateway, vast thermal and solar energy projects, major chemical plants, and extensive salt pan fields. This diverse economic mix places the district at the forefront of maritime logistics and manufacturing.'
                    ) : (
                      'துறைமுகக் கட்டமைப்பு, அனல் மற்றும் புதுப்பிக்கத்தக்க மின்சக்தி திட்டங்கள், இரசாயனத் தொழிற்சாலைகள் மற்றும் உப்புளங்கள் ஆகியவை தூத்துக்குடியை தமிழகத்தின் மிக முக்கியத் தொழில்துறை மண்டலமாக உயர்த்தியுள்ளன.'
                    )}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Salt Industry Segment */}
                    <div className="bg-slate-50 rounded-xl p-5 border border-gray-100">
                      <div className="flex items-center gap-2 text-brand-primary mb-3">
                        <Sun className="w-5 h-5 shrink-0" />
                        <h4 className="text-sm font-bold uppercase tracking-wider">
                          {currentLanguage === 'en' ? 'The Salt Capital of Tamil Nadu' : 'தமிழகத்தின் உப்புக் கிண்ணம்'}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Over 25,000 acres of land are dedicated to marine salt production, making Thoothukudi the largest producer of salt in Tamil Nadu (representing 70% of state output) and second-largest in India. The industry employs thousands of local families. The District Welfare Society places maximum priority on delivering free protective kits, medical health camps, and quality water facilities for salt pan labor groups.'
                        ) : (
                          '25,000 ஏக்கருக்கும் மேற்பட்ட பரப்பளவில் உப்பு உற்பத்தி செய்யப்படுகிறது. தமிழகத்தின் 70% மற்றும் இந்தியாவின் 30% உப்புத் தேவையைப் பூர்த்தி செய்கிறது. உப்பளத் தொழிலாளர்களின் நலன் காக்க மாவட்ட நலச் சங்கம் இலவச காலணி-கண்ணாடிகள் வழங்குதல் மற்றும் நடமாடும் மருத்துவ முகாம்களை நடத்தி வருகின்றது.'
                        )}
                      </p>
                    </div>

                    {/* VOC Port Segment */}
                    <div className="bg-slate-50 rounded-xl p-5 border border-gray-100">
                      <div className="flex items-center gap-2 text-brand-secondary mb-3">
                        <Anchor className="w-5 h-5 shrink-0" />
                        <h4 className="text-sm font-bold uppercase tracking-wider">
                          {currentLanguage === 'en' ? 'V.O. Chidambaranar Port Authority' : 'வ.உ.சிதம்பரனார் துறைமுக ஆணையம்'}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {currentLanguage === 'en' ? (
                          'Commissioned as one of India\'s 12 major deepwater ports, the VOC Port handles container cargo, coal, chemical imports, and petroleum. It acts as an international trading gateway connecting Tamil Nadu to Colombo, Singapore, Europe, and the Middle East, generating major regional employment and service spin-offs.'
                        ) : (
                          'நாட்டின் 12 முக்கியத் துறைமுகங்களில் ஒன்றான இது, கொள்கலன்கள் (Containers), நிலக்கரி, இரசாயனப் பொருட்கள் மற்றும் பெட்ரோலியப் போக்குவரத்தைக் கையாள்கிறது. இலங்கை, சிங்கப்பூர், ஐரோப்பிய நாடுகளுடனான வர்த்தகத் தொடர்புகளை ஏற்படுத்தி பல்லாயிரக்கணக்கானோருக்கு வேலைவாய்ப்பை அளிக்கிறது.'
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Economy Stat Pill Grid */}
                  <div className="border border-slate-100 rounded-xl p-4 flex flex-wrap justify-around gap-4 mt-4 bg-white/50">
                    <div className="text-center">
                      <span className="text-2xl font-bold text-brand-primary block">70%</span>
                      <span className="text-xs text-gray-500">
                        {currentLanguage === 'en' ? "TN's Salt Output" : 'தமிழகத்தின் உப்பு உற்பத்தி'}
                      </span>
                    </div>
                    <div className="text-center border-l border-slate-100 pl-4">
                      <span className="text-2xl font-bold text-brand-secondary block">36M+</span>
                      <span className="text-xs text-gray-500">
                        {currentLanguage === 'en' ? 'Tonnes Port Cargo' : 'டன்கள் துறைமுக சரக்குக் கையாளுதல்'}
                      </span>
                    </div>
                    <div className="text-center border-l border-slate-100 pl-4">
                      <span className="text-2xl font-bold text-amber-600 block">25,000+</span>
                      <span className="text-xs text-gray-500">
                        {currentLanguage === 'en' ? 'Salt Pan Workers' : 'உப்பளத் தொழிலாளர்கள்'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: ADMINISTRATIVE INFO */}
              {activeTab === 'admin' && (
                <div id="tab-content-admin" className="space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                      <Building className="text-brand-primary w-6 h-6" />
                      {currentLanguage === 'en' ? 'District Administrative Framework' : 'மாவட்ட நிர்வாகக் கட்டமைப்பு'}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-justify">
                    {currentLanguage === 'en' ? (
                      'Thoothukudi District is governed by a highly active administration headed by the District Collector, coordinating public security, civil services, rural welfare, and urban development across municipal corporations and rural panchayats.'
                    ) : (
                      'தூத்துக்குடி மாவட்டம் மாவட்ட ஆட்சித்தலைவர் தலைமையிலான நிர்வாகக் கட்டமைப்பின் கீழ் இயங்குகிறது. இது மாநகராட்சி, நகராட்சிகள் மற்றும் ஊராட்சி ஒன்றியங்களின் மூலம் குடிமைச் சேவைகள், உள்கட்டமைப்பு மற்றும் மக்கள் நலத் திட்டங்களை வழங்குகிறது.'
                    )}
                  </p>

                  <div className="space-y-4 mt-6">
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest text-brand-primary">
                      {currentLanguage === 'en' ? 'Administrative Divisions at a Glance' : 'நிர்வாகப் பிரிவுகள் ஒரு பார்வையில்'}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                        <span className="text-xs text-gray-400 block uppercase font-mono">
                          {currentLanguage === 'en' ? 'Revenue Divisions' : 'வருவாய்க் கோட்டங்கள்'}
                        </span>
                        <span className="text-lg font-bold text-gray-900 mt-1 block">3 Divisions</span>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Thoothukudi, Kovilpatti, and Tiruchendur
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                        <span className="text-xs text-gray-400 block uppercase font-mono">
                          {currentLanguage === 'en' ? 'Revenue Taluks' : 'வருவாய் வட்டங்கள் (தாலுகாக்கள்)'}
                        </span>
                        <span className="text-lg font-bold text-gray-900 mt-1 block">8 Taluks</span>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Governed by regional Tahsildars
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                        <span className="text-xs text-gray-400 block uppercase font-mono">
                          {currentLanguage === 'en' ? 'Panchayat Unions' : 'ஊராட்சி ஒன்றியங்கள்'}
                        </span>
                        <span className="text-lg font-bold text-gray-900 mt-1 block">12 Unions</span>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Administering 403 rural village panchayats
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-xl border border-gray-100">
                        <span className="text-xs text-gray-400 block uppercase font-mono">
                          {currentLanguage === 'en' ? 'Municipal Corporations' : 'மாநகராட்சிகள் & நகராட்சிகள்'}
                        </span>
                        <span className="text-lg font-bold text-gray-900 mt-1 block">1 Corporation / 3 Municipalities</span>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Thoothukudi (Corp), Kovilpatti, Kayalpattinam, Tiruchendur (Muni)
                        </p>
                      </div>
                    </div>

                    {/* Public Welfare Mandate Banner */}
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start gap-4 mt-6">
                      <div className="p-2.5 bg-brand-primary text-white rounded-lg shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-blue-900">
                          {currentLanguage === 'en' ? 'The District Welfare Society Directive' : 'மாவட்ட நலச் சங்கத்தின் முக்கியக் கொள்கை'}
                        </h5>
                        <p className="text-xs sm:text-sm text-blue-800 leading-relaxed mt-1 text-justify">
                          {currentLanguage === 'en' ? (
                            'The society operates under the direct presidency of the District Collector. It acts as an accredited channel for deploying corporate CSR donations directly into community infrastructure. This guarantees that all fund expenditures are subjected to stringent audit protocols, preventing administrative leakages and ensuring maximum benefit reach.'
                          ) : (
                            'மாவட்ட நலச் சங்கம் மாவட்ட ஆட்சித்தலைவரின் நேரடித் தலைமையில் இயங்குகிறது. கார்ப்பரேட் நிறுவனங்களின் CSR பங்களிப்புகள் முழுமையாகத் தணிக்கை செய்யப்பட்டு, எவ்வித நிர்வாகக் கசிவுகளும் இன்றி நேரடியாக மாவட்ட மக்களின் கிராமப்புற உள்கட்டமைப்புக்கும், நலிந்த பிரிவினருக்கும் கொண்டு சேர்க்கப்படுவதை சங்கம் உறுதியளிக்கிறது.'
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
