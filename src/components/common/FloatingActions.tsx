import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Scroll To Top (sits above mobile bottom bar) */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-16 right-3 z-40 sm:hidden p-2.5 rounded-full bg-charcoal-800/95 text-yellow hover:bg-yellow hover:text-charcoal-900 border border-charcoal-600 shadow-lg transition-all duration-300 active:scale-95 focus:outline-none"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.5]" />
        </button>
      )}

      {/* Mobile Bottom Conversion Dock */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-charcoal-900/95 backdrop-blur-md border-t border-charcoal-700 shadow-[0_-4px_20px_rgba(0,0,0,0.45)] grid grid-cols-2">
        <a
          href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
          className="flex items-center justify-center gap-2 py-3 px-3 bg-charcoal-900 text-white active:bg-charcoal-800 transition-colors border-r border-charcoal-700 min-h-[52px]"
          aria-label="Call Now"
        >
          <span className="w-7 h-7 rounded-full bg-yellow text-charcoal-900 flex items-center justify-center shrink-0">
            <Phone className="w-3.5 h-3.5" />
          </span>
          <span className="font-heading uppercase font-bold text-sm tracking-wider">Call Now</span>
        </a>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white active:from-emerald-500 active:to-green-400 transition-colors min-h-[52px]"
          aria-label="WhatsApp Enquiry"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span className="font-heading uppercase font-extrabold text-sm tracking-wider">WhatsApp</span>
        </a>
      </div>

      {/* Tablet & Desktop Floating Action Stack */}
      <div className="fixed bottom-5 right-6 z-40 hidden sm:flex flex-col items-end gap-3 pointer-events-none">
        {/* Scroll To Top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="pointer-events-auto p-2.5 rounded-full bg-charcoal-800/90 text-yellow hover:bg-yellow hover:text-charcoal-900 border border-charcoal-600 shadow-lg transition-all duration-300 transform hover:scale-110 focus:outline-none"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </button>
        )}

        {/* Floating WhatsApp Action with Tooltip */}
        <div className="relative group pointer-events-auto">
          <div className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-charcoal-900 text-white text-xs font-semibold py-1.5 px-3 rounded shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-charcoal-700">
            <span>Enquire on WhatsApp</span>
            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-charcoal-900 rotate-45 border-t border-r border-charcoal-700"></div>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white w-12 h-12 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 border-white/20"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span className="sr-only">WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </>
  );
};

