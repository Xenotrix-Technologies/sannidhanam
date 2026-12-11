import React from 'react';
import { Droplets, ArrowRight, Check, Phone, ShieldCheck } from 'lucide-react';
import { WATER_SUPPLY_DATA, COMPANY_INFO } from '../../data/companyData';
import { PageRoute } from '../../types';
import { getWaterSupplyWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface WaterSupplySectionProps {
  onNavigate?: (page: PageRoute, targetSectionId?: string) => void;
  onOpenQuoteModal: (serviceName?: string) => void;
  mode?: 'home' | 'services';
}

/**
 * Reusable Water Supply showcase section for both the Homepage and Services Page.
 */
export const WaterSupplySection: React.FC<WaterSupplySectionProps> = ({
  onNavigate,
  onOpenQuoteModal,
  mode = 'home',
}) => {
  const isHome = mode === 'home';

  return (
    <section
      id="water-supply"
      className={`py-20 sm:py-24 relative scroll-mt-24 ${
        isHome
          ? 'bg-charcoal-50 text-charcoal-500 border-t border-charcoal-200'
          : 'bg-white text-charcoal-500 border-t border-charcoal-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-yellow-600 font-heading font-black uppercase tracking-widest text-xs">
              <Droplets className="w-4 h-4 text-yellow-600 shrink-0" />
              <span>Water Supply &amp; Water Tanker Services</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase text-charcoal-800 tracking-tight leading-[1.05]">
              Reliable Water Supply for Every Need
            </h2>
            <div className="w-16 h-1.5 bg-yellow rounded-full"></div>
            <p className="text-sm sm:text-base text-charcoal-400 mt-2 leading-relaxed">
              From construction sites to drinking water requirements, {COMPANY_INFO.tradingDivision} provides dependable water supply solutions with convenient and timely delivery.
            </p>
          </div>

          {isHome && onNavigate && (
            <button
              onClick={() => onNavigate('water-supply')}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-black text-xs uppercase tracking-wider transition-all shadow-md group shrink-0"
            >
              <span>View Water Supply Details</span>
              <ArrowRight className="w-4 h-4 text-yellow group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>

        {/* Two Service Cards: Construction Water Supply & Drinking Water Supply */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {WATER_SUPPLY_DATA.map((item, idx) => (
            <div
              key={item.id}
              id={item.id}
              className="scroll-mt-28 group bg-white rounded-2xl overflow-hidden border border-charcoal-200 hover:border-yellow shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between target:ring-4 target:ring-yellow/80 target:border-yellow"
            >
              <div>
                {/* Image Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-900">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/20 to-transparent"></div>

                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded bg-yellow text-charcoal-900 font-heading font-black text-[11px] uppercase tracking-wider shadow-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                    <span className="font-heading font-extrabold text-xs text-yellow tracking-widest uppercase">
                      0{idx + 1} / {item.shortTitle}
                    </span>
                    <span className="text-[11px] font-medium text-charcoal-200 hidden sm:inline">
                      7 Days Delivery
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 sm:p-8 space-y-4">
                  <div>
                    <h3 className="font-heading font-black uppercase text-2xl sm:text-3xl text-charcoal-800 group-hover:text-yellow-600 transition-colors tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs font-heading font-bold uppercase tracking-wider text-yellow-600 mt-1">
                      {item.tankerType}
                    </p>
                  </div>

                  <p className="text-sm text-charcoal-500 leading-relaxed">
                    {isHome ? item.shortDesc : item.fullDesc}
                  </p>

                  {/* Key Points List */}
                  <div className="pt-3 border-t border-charcoal-100 space-y-2">
                    {item.highlights.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-500">
                        <Check className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Enquiry & WhatsApp Actions */}
              <div className="px-6 sm:px-8 py-4 bg-charcoal-50/70 border-t border-charcoal-200/70 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(item.title)}
                  aria-label={item.enquiryButtonLabel}
                  className="flex-1 py-3 px-4 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>{isHome ? 'Enquiry Now' : item.enquiryButtonLabel}</span>
                  <ArrowRight className="w-4 h-4 text-yellow" />
                </button>

                <a
                  href={getWaterSupplyWhatsAppUrl(item.whatsappServiceName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:w-auto py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm shrink-0"
                  title={`WhatsApp enquiry for ${item.title}`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Bottom Conversion Bar for Both Water Supply Options */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-charcoal-900 text-white border border-charcoal-700 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-yellow font-heading font-bold text-xs uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>Dedicated Tanker Dispatch • {COMPANY_INFO.tradingDivision}</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
              Need Bulk Water Delivery for Your Site, Home, or Event?
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed">
              Separate dedicated tankers maintained for construction sites and potable drinking water. Call{' '}
              <a href={`tel:${COMPANY_INFO.primaryPhoneRaw}`} className="text-yellow font-semibold hover:underline">
                {COMPANY_INFO.primaryPhone}
              </a>{' '}
              or book directly below.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Construction Water Supply')}
              className="px-5 py-3.5 rounded-lg bg-yellow hover:bg-yellow-400 text-charcoal-900 font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-yellow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enquire About Construction Water</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenQuoteModal('Drinking Water Supply')}
              className="px-5 py-3.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider border border-charcoal-600 hover:border-yellow transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enquire About Drinking Water</span>
              <ArrowRight className="w-4 h-4 text-yellow" />
            </button>

            <a
              href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
              className="px-4 py-3.5 rounded-lg bg-charcoal-800/80 hover:bg-charcoal-700 text-charcoal-100 border border-charcoal-600 font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              aria-label={`Call ${COMPANY_INFO.primaryPhone}`}
            >
              <Phone className="w-4 h-4 text-yellow" />
              <span className="lg:hidden xl:inline">{COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
