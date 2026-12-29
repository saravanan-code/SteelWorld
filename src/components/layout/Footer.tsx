import React from 'react';
import { Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { IronpeakLogo } from './Navbar';
import { COMPANY_INFO } from '../../data/company';
import { ProductCategory } from '../../types';

interface FooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const currentYear = new Date().getFullYear();

  const handleCategoryClick = (cat: ProductCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('products');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-metallic bg-charcoal-950 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <IronpeakLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-400">
              Your trusted partner for premium structural, long, flat, and tubular steel products,
              reliable supply, and industrial solutions.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Linkedin, label: 'LinkedIn', href: '#contact' },
                { icon: Instagram, label: 'Instagram', href: '#contact' },
                { icon: Facebook, label: 'Facebook', href: '#contact' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded border border-metallic bg-charcoal-900 text-steel-400 transition hover:border-forge-500 hover:text-forge-400"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-steel-400">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Products', href: '#products' },
                { label: 'Industries', href: '#industries' },
                { label: 'Request a Quote', href: '#quote' },
                { label: 'Contact Us', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-forge-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-steel-400">
              {(['Long Products', 'Structural', 'Flat Products', 'Pipes & Tubes'] as ProductCategory[]).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(cat)}
                      className="text-left transition hover:text-forge-400"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-steel-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forge-500" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-forge-500" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-forge-500" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-metallic pt-8 text-xs text-steel-500 sm:flex-row">
          <p>&copy; {currentYear} IRONPEAK STEEL. All rights reserved.</p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            Built on Strength. Delivered with Confidence.
          </p>
        </div>
      </div>
    </footer>
  );
};
