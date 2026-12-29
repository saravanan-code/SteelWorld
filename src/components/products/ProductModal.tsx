import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SteelProduct } from '../../types';

interface ProductModalProps {
  product: SteelProduct | null;
  onClose: () => void;
  onRequestPrice: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onRequestPrice,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-metallic bg-charcoal-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 rounded-full border border-metallic bg-charcoal-950/90 p-2 text-steel-300 transition hover:border-forge-500 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-5">
              {/* Left Image Panel */}
              <div className="relative bg-charcoal-950 md:col-span-2">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-full object-cover md:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded bg-forge-500 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Right Details Panel */}
              <div className="p-6 sm:p-8 md:col-span-3">
                <h3
                  id="product-modal-title"
                  className="font-display text-3xl font-extrabold uppercase tracking-wide text-white"
                >
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-300">
                  {product.fullDescription}
                </p>

                {/* Technical Specifications Table */}
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-forge-400">
                    <ShieldCheck className="h-4 w-4" />
                    Technical Specifications
                  </h4>
                  <div className="mt-3 divide-y divide-steel-400/10 rounded-lg border border-metallic bg-charcoal-950/60">
                    {product.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col justify-between gap-1 px-4 py-2.5 text-xs sm:flex-row sm:items-center"
                      >
                        <span className="font-medium text-steel-400">{spec.label}</span>
                        <span className="font-mono text-steel-100 sm:text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applications */}
                <div className="mt-6">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-steel-400">
                    Primary Applications
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {product.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-start gap-2 text-xs text-steel-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forge-500" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer CTA */}
                <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-metallic pt-5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded border border-metallic px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-steel-300 transition hover:text-white"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRequestPrice(product.name);
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 rounded bg-forge-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-forge-500/25 transition hover:bg-forge-600"
                  >
                    Request Price for {product.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
