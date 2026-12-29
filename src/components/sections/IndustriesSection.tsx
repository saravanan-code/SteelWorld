import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Landmark,
  Factory,
  Cog,
  Wrench,
  HardHat,
  ArrowUpRight,
} from 'lucide-react';
import { INDUSTRIES } from '../../data/industries';

const INDUSTRY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  construction: Building2,
  infrastructure: Landmark,
  manufacturing: Factory,
  engineering: Cog,
  fabrication: Wrench,
  'industrial-projects': HardHat,
};

interface IndustriesSectionProps {
  onSelectIndustryProduct: (productName: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onSelectIndustryProduct,
}) => {
  return (
    <section id="industries" className="relative border-t border-metallic bg-charcoal-900 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-forge-500">
            Industries We Serve
          </span>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Engineered for Every Heavy Sector
          </h2>
          <p className="mt-3 text-base text-steel-400">
            From high-rise foundations to precision OEM manufacturing lines, IRONPEAK STEEL
            supplies sector-specific grades and profiles built for real-world loads.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, index) => {
            const Icon = INDUSTRY_ICONS[industry.id] || Building2;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-metallic bg-charcoal-950 transition-all duration-300 hover:-translate-y-1 hover:border-forge-500/50"
              >
                {/* Background Image Header */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/55 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-forge-500/40 bg-charcoal-950/90 text-forge-400 backdrop-blur-md">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                        {industry.name}
                      </h3>
                      <p className="font-mono text-[11px] text-steel-400">{industry.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed text-steel-400">
                    {industry.description}
                  </p>

                  <div className="mt-5 border-t border-metallic pt-4">
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-steel-500">
                      Key Supplied Products
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {industry.keyProducts.map((prod) => (
                        <button
                          key={prod}
                          type="button"
                          onClick={() => onSelectIndustryProduct(prod)}
                          className="inline-flex items-center gap-1 rounded border border-metallic bg-charcoal-900 px-2.5 py-1 text-xs text-steel-200 transition hover:border-forge-500/60 hover:text-forge-400"
                        >
                          {prod}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
