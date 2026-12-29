import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, STEEL_PRODUCTS } from '../../data/products';
import { ProductCategory, SteelProduct } from '../../types';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

interface ProductCatalogueProps {
  activeCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  onRequestPrice: (productName: string) => void;
}

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({
  activeCategory,
  onCategoryChange,
  onRequestPrice,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<SteelProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STEEL_PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.grade.toLowerCase().includes(q) ||
        product.standard.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="products"
      className="relative border-t border-metallic bg-charcoal-950 bg-steel-grid py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-forge-500">
              Product Catalogue
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Precision-Engineered Steel Range
            </h2>
            <p className="mt-3 text-base text-steel-400">
              Explore our 10 core structural, long, flat, and tubular steel product lines. Filter
              by category, search by grade or standard, and request pricing directly.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, grades, IS/ASTM..."
              aria-label="Search steel products"
              className="w-full rounded-md border border-metallic bg-charcoal-900 py-3 pl-10 pr-9 text-sm text-white placeholder-steel-500 transition focus:border-forge-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-metallic pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-steel-400">
              <SlidersHorizontal className="h-3.5 w-3.5 text-forge-500" />
              Category:
            </span>
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    isActive
                      ? 'bg-forge-500 text-white shadow-md shadow-forge-500/20'
                      : 'border border-metallic bg-charcoal-900 text-steel-300 hover:border-steel-400/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-xs text-steel-400">
            Showing <span className="font-semibold text-white">{filteredProducts.length}</span> of{' '}
            {STEEL_PRODUCTS.length} products
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onRequestPrice={onRequestPrice}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-xl border border-metallic bg-charcoal-900/70 p-12 text-center">
            <p className="font-display text-2xl font-bold uppercase text-white">
              No Matching Steel Products Found
            </p>
            <p className="mt-2 text-sm text-steel-400">
              Try clearing your search query or switching back to &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('All');
              }}
              className="mt-5 rounded bg-forge-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-forge-600"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Technical Details Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestPrice={onRequestPrice}
      />
    </section>
  );
};
