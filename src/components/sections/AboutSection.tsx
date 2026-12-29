import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, ShieldCheck, Users, Truck } from 'lucide-react';

const ABOUT_PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To supply structurally dependable, specification-accurate steel products with transparent pricing and responsive logistics for every project scale.',
  },
  {
    icon: Compass,
    title: 'Our Vision',
    description:
      'To be the most trusted industrial steel trading and manufacturing partner—setting the benchmark for material integrity and supply-chain reliability.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Commitment',
    description:
      'Every batch is sourced and processed to strict dimensional, chemical, and mechanical tolerances so engineers and builders can specify with confidence.',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
    description:
      'Dedicated technical account support from initial inquiry and grade selection through custom cutting, bundling, and post-delivery coordination.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description:
      'Streamlined stockyard dispatch and coordinated fleet scheduling designed to keep your construction sites and fabrication floors moving on time.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative border-t border-metallic bg-charcoal-900 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-xl border border-metallic bg-charcoal-950 shadow-2xl">
              <img
                src="/images/steel-warehouse.svg"
                alt="IRONPEAK STEEL industrial warehouse and gantry crane operations"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-metallic bg-charcoal-950/85 p-4 backdrop-blur-md">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-forge-400">
                    IRONPEAK STEEL
                  </span>
                  <span className="font-display text-lg font-bold uppercase text-white">
                    Integrated Stockyard &amp; Supply Hub
                  </span>
                </div>
                <a
                  href="#quote"
                  className="rounded bg-forge-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-forge-600"
                >
                  Partner With Us
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-forge-500">
              About Us
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-5xl">
              More Than Steel.{' '}
              <span className="text-gradient-steel">A Stronger Way to Build.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-steel-300">
              IRONPEAK STEEL is a dedicated steel trading and manufacturing enterprise serving
              builders, fabricators, infrastructure contractors, and industrial manufacturers. We
              bridge the gap between primary mill production and active project sites with
              ready-to-dispatch inventory across structural, long, flat, and tubular steel.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-steel-400">
              Whether your requirement is a multi-grade structural package for a commercial complex
              or precision-cut plates and rods for an assembly line, our focus remains constant:
              uncompromising material quality, clear communication, and dependable fulfillment.
            </p>
          </motion.div>
        </div>

        {/* Five Core Pillars */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ABOUT_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group rounded-lg border border-metallic bg-charcoal-950/75 p-5 transition-all hover:border-forge-500/50 hover:bg-charcoal-850"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-forge-500/30 bg-forge-500/10 text-forge-400 transition group-hover:bg-forge-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-steel-400">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
