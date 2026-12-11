import React from 'react';
import { Layers, ArrowRight, Check, Phone, ShieldCheck } from 'lucide-react';
import { FOUR_MAIN_SERVICES, COMPANY_INFO } from '../../data/companyData';
import { PageRoute } from '../../types';
import { getRouteHref, handleSpaLinkClick } from '../../utils/routes';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface FeaturedServicesSectionProps {
  onNavigate: (page: PageRoute, targetSectionId?: string) => void;
  onOpenQuoteModal: (serviceName?: string) => void;
}

/**
 * Homepage Four Main Services showcase displaying Construction Water Supply,
 * Drinking Water Supply, Skid Machine Available for Hire, and Red Soil Supply
 * with equal visual importance.
 */
export const FeaturedServicesSection: React.FC<FeaturedServicesSectionProps> = ({
  onNavigate,
  onOpenQuoteModal,
}) => {
  return (
    <section
      id="water-supply"
      className="py-14 sm:py-24 bg-charcoal-50 text-charcoal-500 border-t border-charcoal-200 relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-14 gap-5 sm:gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-yellow-600 font-heading font-black uppercase tracking-widest text-xs">
              <Layers className="w-4 h-4 text-yellow-600 shrink-0" />
              <span>Water Supply • Equipment Hire • Red Soil Supply</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase text-charcoal-800 tracking-tight leading-[1.05]">
              Reliable Water, Skid Machine &amp; Red Soil Supply
            </h2>
            <div className="w-16 h-1.5 bg-yellow rounded-full"></div>
            <p className="text-sm sm:text-base text-charcoal-400 mt-2 leading-relaxed">
              From construction sites and drinking water requirements to skid machine hire and bulk red soil supply, {COMPANY_INFO.tradingDivision} delivers dependable solutions tailored to your quantity and delivery needs.
            </p>
          </div>

          <a
            href={getRouteHref('water-supply')}
            onClick={(e) => handleSpaLinkClick(e, 'water-supply', onNavigate)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-black text-xs uppercase tracking-wider transition-all shadow-md group shrink-0 cursor-pointer"
          >
            <span>Explore Water Supply Page</span>
            <ArrowRight className="w-4 h-4 text-yellow group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Equal-Importance Four Main Services Grid:
            1 col on narrow mobile, balanced 2x2 on tablet/laptop, 4-col on wide desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {FOUR_MAIN_SERVICES.map((item, idx) => (
            <div
              key={item.id}
              id={item.id}
              className="scroll-mt-28 group bg-white rounded-2xl overflow-hidden border border-charcoal-200 hover:border-yellow shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                {/* Photograph */}
                <div
                  onClick={() => onNavigate(item.targetRoute, item.targetSectionId)}
                  className="relative aspect-[16/10] overflow-hidden bg-charcoal-900 cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/15 to-transparent"></div>

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded bg-yellow text-charcoal-900 font-heading font-black text-[11px] uppercase tracking-wider shadow-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                    <span className="font-heading font-extrabold text-[11px] text-yellow tracking-widest uppercase">
                      0{idx + 1} / {item.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Title & Copy */}
                <div className="p-5 sm:p-6 space-y-3">
                  <div>
                    <h3
                      onClick={() => onNavigate(item.targetRoute, item.targetSectionId)}
                      className="font-heading font-black uppercase text-xl text-charcoal-800 group-hover:text-yellow-600 transition-colors tracking-wide leading-tight cursor-pointer"
                    >
                      {item.title}
                    </h3>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-yellow-600 mt-1">
                      {item.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-charcoal-500 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Key Points */}
                  <div className="pt-2.5 border-t border-charcoal-100 space-y-1.5">
                    {item.highlights.map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-charcoal-500">
                        <Check className="w-3.5 h-3.5 text-yellow-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enquiry Actions Footer */}
              <div className="p-5 sm:p-6 pt-3.5 bg-charcoal-50/70 border-t border-charcoal-200/70 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(item.modalValue)}
                  aria-label={`Enquire Now for ${item.title}`}
                  className="w-full py-2.5 px-4 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Enquiry Now</span>
                  <ArrowRight className="w-3.5 h-3.5 text-yellow" />
                </button>

                <a
                  href={item.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                  title={`WhatsApp enquiry for ${item.title}`}
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Direct Dispatch Banner */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-charcoal-900 text-white border border-charcoal-700 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-yellow font-heading font-bold text-xs uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Dispatch • {COMPANY_INFO.tradingDivision}</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
              Schedule Water Supply, Skid Machine Hire or Bulk Red Soil
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed">
              Call{' '}
              <a
                href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                className="text-yellow font-semibold hover:underline"
              >
                {COMPANY_INFO.primaryPhone}
              </a>{' '}
              or send your requirement directly to check availability and delivery schedules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Construction Water Supply')}
              className="w-full sm:w-auto px-4 py-3 rounded-lg bg-yellow hover:bg-yellow-400 text-charcoal-900 font-heading font-black text-xs uppercase tracking-wider transition-all shadow-yellow-sm cursor-pointer text-center"
            >
              Enquire Construction Water
            </button>
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Drinking Water Supply')}
              className="w-full sm:w-auto px-4 py-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-bold text-xs uppercase tracking-wider border border-charcoal-600 hover:border-yellow transition-all cursor-pointer text-center"
            >
              Enquire Drinking Water
            </button>
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Materials Supply: Red Soil Available')}
              className="w-full sm:w-auto px-4 py-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-bold text-xs uppercase tracking-wider border border-charcoal-600 hover:border-yellow transition-all cursor-pointer text-center"
            >
              Enquire Red Soil
            </button>
            <a
              href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
              className="w-full sm:w-auto px-4 py-3 rounded-lg bg-charcoal-800/80 hover:bg-charcoal-700 text-charcoal-100 border border-charcoal-600 font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              aria-label={`Call ${COMPANY_INFO.primaryPhone}`}
            >
              <Phone className="w-4 h-4 text-yellow" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
