import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { FAQS_DATA, COMPANY_INFO } from '../../data/companyData';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface FaqSectionProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenQuoteModal }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Machinery', 'Materials', 'Water Supply', 'Services', 'Booking'];

  const filteredFaqs = activeCategory === 'All'
    ? FAQS_DATA
    : FAQS_DATA.filter((faq) => faq.category === activeCategory);

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-14 sm:py-24 bg-white text-charcoal-500 relative scroll-mt-24 border-t border-charcoal-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-yellow-600 font-heading font-black uppercase tracking-widest text-xs">
            <HelpCircle className="w-4 h-4 text-yellow-600" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-charcoal-800 leading-[1.05]">
            Everything You Need To Know
          </h2>
          <div className="w-16 h-1 bg-yellow rounded-full mx-auto"></div>
          <p className="text-sm sm:text-base text-charcoal-400 mt-2">
            Clear, upfront information about machinery &amp; skid machine rentals, construction &amp; drinking water tankers, red soil, building materials, and site execution across Thrissur &amp; Kerala.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-charcoal-900 text-yellow shadow-md'
                    : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List with Microdata */}
        <div className="space-y-3.5" itemScope itemType="https://schema.org/FAQPage">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-charcoal-50 border-yellow shadow-md'
                    : 'bg-white border-charcoal-200 hover:border-charcoal-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span
                    itemProp="name"
                    className={`font-heading font-bold text-base sm:text-lg uppercase tracking-wide transition-colors ${
                      isOpen ? 'text-charcoal-900' : 'text-charcoal-800'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-yellow text-charcoal-900 rotate-180'
                        : 'bg-charcoal-100 text-charcoal-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                    className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-charcoal-500 leading-relaxed border-t border-charcoal-200/60 pt-3 animate-fade-in"
                  >
                    <p itemProp="text">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Contact Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-charcoal-900 text-white border border-charcoal-700 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-heading font-black text-xl uppercase tracking-wide text-white">
              Have a Specific Site Requirement?
            </h4>
            <p className="text-xs sm:text-sm text-charcoal-300">
              Speak directly with our field dispatch team for instant availability, machine advice, or quarry delivery scheduling.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-bold text-xs uppercase tracking-wider border border-charcoal-600 transition-colors"
            >
              <Phone className="w-4 h-4 text-yellow" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
            <a
              href={getWhatsAppUrl('Hello Sannidhanam Earth Movers, I have a question regarding machinery rental & materials.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-black text-xs uppercase tracking-wider transition-colors shadow-md"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <button
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-yellow hover:bg-yellow-400 text-charcoal-900 font-heading font-black text-xs uppercase tracking-wider transition-colors shadow-yellow-sm"
            >
              <span>Get Free Quote</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
