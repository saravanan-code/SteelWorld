import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';

export const ContactSection: React.FC = () => {
  const whatsappDirectUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello IRONPEAK STEEL, I would like to enquire about steel products and pricing.'
  )}`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.mapQuery}`;

  return (
    <section
      id="contact"
      className="relative border-t border-metallic bg-charcoal-950 bg-steel-grid py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-forge-500">
            Contact Us
          </span>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Visit Our Yard or Reach Our Desk
          </h2>
          <p className="mt-3 text-base text-steel-400">
            Connect with our sales and dispatch team for stock availability, mill test details,
            and bulk project logistics.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-lg border border-metallic bg-charcoal-900/90 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-forge-500/30 bg-forge-500/10 text-forge-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Company Location
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-steel-300">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-metallic bg-charcoal-900/90 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-forge-500/30 bg-forge-500/10 text-forge-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Phone Number
                  </h3>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-block font-mono text-sm text-steel-200 transition hover:text-forge-400"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-metallic bg-charcoal-900/90 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-forge-500/30 bg-forge-500/10 text-forge-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Email Address
                  </h3>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1 inline-block font-mono text-sm text-steel-200 transition hover:text-forge-400"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-metallic bg-charcoal-900/90 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-forge-500/30 bg-forge-500/10 text-forge-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Business Hours
                  </h3>
                  <p className="mt-1 text-sm text-steel-300">{COMPANY_INFO.businessHours}</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-emerald-600 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp Now
            </a>
          </motion.div>

          {/* Google Maps Integration Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-xl border border-metallic bg-charcoal-900 p-6">
              {/* Stylized Industrial Map Grid Background */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 52% 48%, rgba(249,115,22,0.28) 0%, transparent 45%), linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 36px 36px, 36px 36px',
                }}
              />

              {/* Top Map Status Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-md border border-metallic bg-charcoal-950/90 px-3 py-1.5 font-mono text-xs text-steel-200 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-forge-500" />
                  Google Maps Integration Placeholder
                </span>
                <span className="font-mono text-xs text-steel-400">
                  Coords: {COMPANY_INFO.mapCoordinates}
                </span>
              </div>

              {/* Center Pin Marker */}
              <div className="relative z-10 my-auto flex flex-col items-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-forge-500 bg-charcoal-950/90 text-forge-500 shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                  <MapPin className="h-8 w-8" />
                </div>
                <div className="mt-4 rounded-lg border border-metallic bg-charcoal-950/90 px-5 py-3 backdrop-blur-md">
                  <div className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    IRONPEAK STEEL — Main Stockyard
                  </div>
                  <div className="mt-1 text-xs text-steel-400">{COMPANY_INFO.address}</div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-metallic pt-4">
                <span className="text-xs text-steel-400">
                  Replace with your Google Maps Embed API key or iframe URL for production.
                </span>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-charcoal-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-forge-500"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
