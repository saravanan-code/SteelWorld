import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Layers } from 'lucide-react';
import { SteelProduct } from '../../types';

interface ProductCardProps {
  product: SteelProduct;
  index: number;
  onRequestPrice: (productName: string) => void;
  onViewDetails: (product: SteelProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onRequestPrice,
  onViewDetails,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-lg border border-metallic bg-charcoal-900/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-forge-500/50 hover:shadow-2xl hover:shadow-black/60"
    >
      {/* Image Header */}
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-850">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent opacity-80" />

        {/* Category Badge */}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded border border-steel-400/20 bg-charcoal-950/85 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-steel-200 backdrop-blur-md">
          <Layers className="h-3 w-3 text-forge-400" />
          {product.category}
        </span>

        {/* Quick Inspect Button */}
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded bg-charcoal-950/85 px-3 py-1.5 text-xs font-medium text-steel-200 opacity-90 backdrop-blur-md transition hover:bg-forge-500 hover:text-white group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          Specs
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-bold tracking-wide text-white transition-colors group-hover:text-forge-400">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-steel-400">
          {product.shortDescription}
        </p>

        {/* Key Technical Specs Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-md border border-metallic bg-charcoal-950/60 p-3 text-xs">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-steel-500">
              Grade
            </span>
            <span className="font-medium text-steel-200">{product.grade}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-steel-500">
              Size Range
            </span>
            <span className="font-medium text-steel-200">{product.sizeRange}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-steel-500">
              Standard
            </span>
            <span className="font-medium text-steel-200">{product.standard}</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-steel-500">
              Finish
            </span>
            <span className="font-medium text-steel-200">{product.finish}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onRequestPrice(product.name)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded bg-forge-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-forge-600"
          >
            Request Price
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="rounded border border-metallic bg-charcoal-800 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-steel-200 transition hover:border-steel-400/50 hover:text-white"
          >
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
};
