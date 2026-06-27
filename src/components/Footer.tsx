import React from 'react';
import { DISTRICT_LINKS } from '../data';
import { Facebook, Twitter, Youtube, Linkedin, Globe, MapPin, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  currentLanguage: 'en' | 'ta';
}

export default function Footer({ currentLanguage }: FooterProps) {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Column 1: Society Info & Social Media */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <h4 className="text-white text-lg font-serif font-bold tracking-tight">
                {currentLanguage === 'en' ? 'Thoothukudi District Welfare Society' : 'தூத்துக்குடி மாவட்ட நலச் சங்கம்'}
              </h4>
              <p className="text-brand-primary font-medium text-sm">
                {currentLanguage === 'en' ? 'District Administration Patronage' : 'மாவட்ட நிர்வாகத்தின் ஆதரவு பெற்றது'}
              </p>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed text-justify">
              {currentLanguage === 'en' 
                ? 'Registered social welfare body dedicated to transparent CSR aggregation, rural modernization, health services, and agrarian empowerment in Thoothukudi district, Tamil Nadu.'
                : 'தூத்துக்குடி மாவட்டத்தில் கார்ப்பரேட் சமூகப் பொறுப்பு (CSR) நிதியைக் கொண்டு கிராமப்புற மேம்பாடு, கல்வி மற்றும் விவசாயப் பணிகளை மேற்கொள்ளும் பதிவு செய்யப்பட்ட அரசு சார்ந்த சமூக அமைப்பு.'}
            </p>

            {/* Social Media Links */}
            <div className="space-y-3">
              <h5 className="text-white text-xs font-bold uppercase tracking-wider">
                {currentLanguage === 'en' ? 'Connect With Us' : 'எங்களை பின்தொடர'}
              </h5>
              <div className="flex space-x-4">
                <a 
                  id="social-fb"
                  href="https://facebook.com/ThoothukudiDistrictCollector" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-primary text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  id="social-tw"
                  href="https://twitter.com/collr_tuty" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-sky-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  title="Twitter (X)"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a 
                  id="social-yt"
                  href="https://youtube.com/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a 
                  id="social-ln"
                  href="https://linkedin.com/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Regional/Thoothukudi Links */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">
              {currentLanguage === 'en' ? 'Thoothukudi Official Links' : 'தூத்துக்குடி அதிகாரப்பூர்வ இணைப்புகள்'}
            </h4>
            <ul className="space-y-3">
              {DISTRICT_LINKS.map((link, idx) => (
                <li key={idx} className="text-xs">
                  <a
                    id={`footer-link-${idx}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-start gap-1.5 text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block">{link.label}</span>
                      <span className="text-[10px] text-slate-500">{link.desc}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details / Address */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">
              {currentLanguage === 'en' ? 'Administrative Head' : 'நிர்வாக அலுவலகம்'}
            </h4>
            <ul className="space-y-4 text-xs text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>
                  <strong>Office of the District Collector</strong><br />
                  District Collectorate Complex,<br />
                  Thoothukudi - 628001,<br />
                  Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                <span>+91 461 2340600</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                <span>collrtut@nic.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-brand-primary shrink-0" />
                <a href="https://thoothukudi.nic.in" className="hover:underline">thoothukudi.nic.in</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright area */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              &copy; {new Date().getFullYear()} Thoothukudi District Welfare Society. All Rights Reserved.
            </span>
          </div>
          <div>
            <span>
              {currentLanguage === 'en' 
                ? 'Designed for Thoothukudi District Welfare Society | Tamil Nadu, India' 
                : 'தூத்துக்குடி மாவட்ட நலச் சங்கத்திற்காக வடிவமைக்கப்பட்டது | தமிழ்நாடு, இந்தியா'}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
