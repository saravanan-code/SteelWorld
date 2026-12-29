import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BadgeDollarSign,
  Warehouse,
  Clock,
  Headphones,
  Grid3X3,
} from 'lucide-react';

const ADVANTAGES = [
  {
    icon: Award,
    metric: '100% Spec-Matched',
    title: 'Quality Steel Products',
    description:
      'Consistent metallurgical quality across structural, flat, long, and tubular steel lines sourced from dependable mills.',
  },
  {
    icon: BadgeDollarSign,
    metric: 'Direct Mill & Yard',
    title: 'Competitive Pricing',
    description:
      'Transparent, volume-optimized quotations with zero hidden markups for contractors, fabricators, and OEM buyers.',
  },
  {
    icon: Warehouse,
    metric: 'Ready Stockyards',
    title: 'Reliable Supply',
    description:
      'Well-stocked inventory across high-demand sizes and grades to support both urgent spot orders and phased project schedules.',
  },
  {
    icon: Clock,
    metric: 'Scheduled Dispatch',
    title: 'On-Time Delivery',
    description:
      'Coordinated loading and transport logistics so steel reaches your job site or factory floor right when required.',
  },
  {
    icon: Headphones,
    metric: 'Dedicated Desk',
    title: 'Customer Support',
    description:
      'Responsive sales engineers ready to assist with grade equivalents, weight calculations, and custom order specifications.',
  },
  {
    icon: Grid3X3,
    metric: '10 Core Lines',
    title: 'Wide Product Range',
    description:
      'Single-source convenience from TMT bars and heavy beams to GI/MS pipes, plates, sheets, rods, and chequered plates.',
  },
];

const SITE_CAPABILITIES = [
  { label: 'Core Steel Product Lines', value: '10' },
  { label: 'Industrial Sectors Served', value: '06' },
  { label: 'Product Categories', value: '04' },
  { label: 'Direct Quote Channels', value: 'Web • WhatsApp • Email' },
];

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="relative border-t border-metallic bg-charcoal-950 bg-steel-grid py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-forge-500">
              Why Choose Us
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Built for Industrial Dependability
            </h2>
          </div>
          <p className="max-w-md text-sm text-steel-400">
            Every order at IRONPEAK STEEL is backed by responsive coordination, clear
            documentation, and an unwavering focus on structural integrity.
          </p>
        </div>

        {/* Animated Capability Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-xl border border-metallic bg-charcoal-900/90 p-6 lg:grid-cols-4">
          {SITE_CAPABILITIES.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="border-l-2 border-forge-500/70 pl-4"
            >
              <div className="font-display text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-steel-400">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 6 Feature Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative overflow-hidden rounded-lg border border-metallic bg-charcoal-900/80 p-6 transition-all hover:border-forge-500/50 hover:bg-charcoal-850"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md border border-forge-500/30 bg-forge-500/10 text-forge-400 transition group-hover:bg-forge-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-steel-500 group-hover:text-forge-400">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
