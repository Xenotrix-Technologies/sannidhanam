import React, { useState, useEffect } from 'react';
import { Droplets, Check, ArrowRight, Phone, Truck, ShieldCheck, Clock } from 'lucide-react';
import { WATER_SUPPLY_DATA, COMPANY_INFO } from '../data/companyData';
import { getWaterSupplyWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';

interface WaterSupplyPageProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const WaterSupplyPage: React.FC<WaterSupplyPageProps> = ({ onOpenQuoteModal }) => {
  const [selectedCapacity, setSelectedCapacity] = useState<Record<string, string>>({
    'construction-water': '12,000 L Tanker',
    'drinking-water': '6,000 L Tanker',
  });

  useEffect(() => {
    const rawHash = window.location.hash;
    if (rawHash) {
      const match = rawHash.match(/#([a-zA-Z0-9-]+)$/);
      if (match && match[1] && match[1] !== 'water-supply') {
        const targetId = match[1];
        const timer = setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleCapacitySelect = (id: string, capacity: string) => {
    setSelectedCapacity((prev) => ({ ...prev, [id]: capacity }));
  };

  return (
    <div className="pt-20 sm:pt-24 bg-charcoal-50 text-charcoal-500">
      {/* Water Supply Hero Banner */}
      <section className="bg-charcoal-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/water/water-hero-banner.jpg"
            alt="Bulk water tanker truck supplying construction water at building project site in Thrissur"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-900/95 to-charcoal-900/75"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-yellow font-heading font-black uppercase tracking-widest text-xs">
              <Droplets className="w-4 h-4 text-yellow" />
              <span>{COMPANY_INFO.tradingDivision} • Bulk Water Delivery Services</span>
            </div>

            <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-[1.02]">
              Reliable Water Supply <br />
              <span className="text-yellow">For Every Need</span>
            </h1>

            <div className="w-20 h-1.5 bg-yellow rounded-full"></div>

            <p className="text-base sm:text-lg text-charcoal-200 leading-relaxed font-normal">
              From construction sites to drinking water requirements, {COMPANY_INFO.tradingDivision} provides dependable water supply solutions with convenient and timely delivery across Thrissur and Central Kerala.
            </p>

            {/* Primary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuoteModal('Construction Water Supply')}
                className="px-6 py-3.5 rounded-lg bg-yellow hover:bg-yellow-400 text-charcoal-900 font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-yellow-sm flex items-center gap-2 cursor-pointer"
              >
                <span>Enquire About Construction Water</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuoteModal('Drinking Water Supply')}
                className="px-6 py-3.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white border border-charcoal-600 hover:border-yellow font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Enquire About Drinking Water</span>
                <ArrowRight className="w-4 h-4 text-yellow" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                className="px-5 py-3.5 rounded-lg bg-charcoal-800/80 hover:bg-charcoal-700 text-white border border-charcoal-600 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-yellow" />
                <span>{COMPANY_INFO.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Water Supply Service Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {WATER_SUPPLY_DATA.map((service, index) => {
            const isReversed = index % 2 !== 0;
            const currentCapacity =
              selectedCapacity[service.id] || service.deliveryCapacityOptions[0];

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 bg-white rounded-3xl overflow-hidden border border-charcoal-200 shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-10 target:ring-4 target:ring-yellow/80 target:border-yellow"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
                  {/* Image Column */}
                  <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-charcoal-900 shadow-lg border border-charcoal-200">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent"></div>

                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded bg-yellow text-charcoal-900 font-heading font-black text-xs uppercase tracking-wider shadow-sm">
                          {service.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <span className="font-heading font-black text-xs text-yellow tracking-widest uppercase block">
                          0{index + 1} / WATER SUPPLY SERVICE
                        </span>
                        <span className="text-xs text-charcoal-200 mt-0.5 block">
                          {service.tankerType}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 space-y-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div>
                      <h2 className="font-heading font-black uppercase text-2xl sm:text-4xl text-charcoal-800 tracking-wide">
                        {service.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-heading font-bold uppercase tracking-wider text-yellow-600 mt-1">
                        {service.tagline}
                      </p>
                      <div className="w-12 h-1 bg-yellow rounded-full mt-2.5"></div>
                    </div>

                    <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed font-normal">
                      {service.fullDesc}
                    </p>

                    {/* Key Service Highlights & Applications */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="p-4 rounded-xl bg-charcoal-50 border border-charcoal-100">
                        <h3 className="font-heading font-bold uppercase text-xs text-charcoal-800 tracking-wider mb-2.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow"></span>
                          <span>Service Coverage</span>
                        </h3>
                        <ul className="space-y-2 text-xs text-charcoal-500">
                          {service.highlights.map((item, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-yellow-600 shrink-0 mt-0.5 stroke-[2.5]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-charcoal-50 border border-charcoal-100">
                        <h3 className="font-heading font-bold uppercase text-xs text-charcoal-800 tracking-wider mb-2.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow"></span>
                          <span>Primary Applications</span>
                        </h3>
                        <ul className="space-y-2 text-xs text-charcoal-500">
                          {service.applications.map((app, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-yellow-600 shrink-0 mt-0.5 stroke-[2.5]" />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Preferred Tanker Load Selection */}
                    <div className="pt-2">
                      <span className="block text-[11px] font-heading font-bold uppercase text-charcoal-500 tracking-wider mb-2">
                        Select Preferred Delivery Volume:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {service.deliveryCapacityOptions.map((cap) => (
                          <button
                            key={cap}
                            type="button"
                            onClick={() => handleCapacitySelect(service.id, cap)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                              currentCapacity === cap
                                ? 'bg-charcoal-900 text-yellow shadow-sm'
                                : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200'
                            }`}
                          >
                            {cap}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Enquiry & WhatsApp Buttons */}
                    <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuoteModal(`${service.title} (${currentCapacity})`)
                        }
                        className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <span>{service.enquiryButtonLabel}</span>
                        <ArrowRight className="w-4 h-4 text-yellow" />
                      </button>

                      <a
                        href={getWaterSupplyWhatsAppUrl(
                          service.whatsappServiceName,
                          currentCapacity
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>WhatsApp: {currentCapacity}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bulk Water Tanker Fleet & Quality Assurance Section */}
      <section className="py-12 sm:py-20 bg-charcoal-900 text-white border-t border-charcoal-700 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-yellow font-heading font-black uppercase tracking-widest text-xs">
                  <Truck className="w-4 h-4" />
                  <span>Water Tanker Fleet &amp; Delivery Standards</span>
                </div>
                <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-[1.05]">
                  Punctual Water Tanker Services Across Thrissur
                </h2>
                <div className="w-16 h-1 bg-yellow rounded-full"></div>
              </div>

              <p className="text-sm sm:text-base text-charcoal-300 leading-relaxed">
                Whether you require continuous bulk water delivery for concrete curing or clean drinking water for a household, office, shop, or public function, our water tanker fleet operates every day of the week to prevent any disruption.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-charcoal-800 border border-charcoal-700 space-y-1.5">
                  <ShieldCheck className="w-5 h-5 text-yellow" />
                  <h4 className="font-heading font-bold uppercase text-sm text-white">
                    Segregated Tanker Fleet
                  </h4>
                  <p className="text-xs text-charcoal-400">
                    Clean stainless potable water tankers are strictly dedicated for drinking water delivery only.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-charcoal-800 border border-charcoal-700 space-y-1.5">
                  <Clock className="w-5 h-5 text-yellow" />
                  <h4 className="font-heading font-bold uppercase text-sm text-white">
                    7 Days a Week Delivery
                  </h4>
                  <p className="text-xs text-charcoal-400">
                    Fast dispatch from SM Junction, Thrissur between 6:00 AM and 9:00 PM daily, including Sundays.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                  className="px-6 py-3.5 rounded-lg bg-yellow hover:bg-yellow-400 text-charcoal-900 font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-yellow-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {COMPANY_INFO.primaryPhone}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.secondaryPhoneRaw}`}
                  className="px-5 py-3.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 text-white border border-charcoal-600 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-yellow" />
                  <span>{COMPANY_INFO.secondaryPhone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border-2 border-charcoal-700 shadow-2xl aspect-[16/10] bg-charcoal-800">
                <img
                  src="/water/bulk-water-delivery.jpg"
                  alt="Bulk water delivery tanker truck serving construction sites and commercial properties in Kerala"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white">
                  <span className="font-heading font-bold uppercase tracking-wider text-yellow">
                    High-Capacity Bulk Water Tanker Fleet
                  </span>
                  <span className="text-charcoal-300">Thrissur &amp; Central Kerala</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
