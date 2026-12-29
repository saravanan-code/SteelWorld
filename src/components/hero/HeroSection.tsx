import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, ChevronDown, Sparkles } from 'lucide-react';
import { SteelWarehouseScene } from './SteelWarehouseScene';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('3D Scene fallback activated:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const StaticWarehouseFallback: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-charcoal-950">
    <img
      src="/images/steel-warehouse.svg"
      alt="IRONPEAK STEEL Industrial Warehouse"
      className="h-full w-full object-cover opacity-45"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/75 to-charcoal-950/30" />
  </div>
);

interface HeroSectionProps {
  onExploreProducts: () => void;
  onSelectProductFrom3D: (productName: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onSelectProductFrom3D,
}) => {
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [active3DAsset, setActive3DAsset] = useState<string | null>(null);

  useEffect(() => {
    setWebglReady(checkWebGLSupport());
  }, []);

  const handle3DSelect = (name: string) => {
    setActive3DAsset(name);
    onSelectProductFrom3D(name);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-charcoal-950 pt-20"
    >
      {/* 3D Warehouse Canvas Background */}
      <div className="absolute inset-0 z-0">
        {webglReady ? (
          <WebGLErrorBoundary fallback={<StaticWarehouseFallback />}>
            <Suspense fallback={<StaticWarehouseFallback />}>
              <SteelWarehouseScene onSelectProduct={handle3DSelect} />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <StaticWarehouseFallback />
        )}
      </div>

      {/* Subtle Dark Readability Scrim on Left for Crisp Typography */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-charcoal-950/95 via-charcoal-950/70 to-transparent lg:via-charcoal-950/50" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-charcoal-950 to-transparent" />

      {/* Foreground Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-forge-500/30 bg-charcoal-900/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-forge-500 shadow-[0_0_8px_#f97316]" />
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-steel-200">
              Industrial Steel Manufacturing &amp; Supply
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-5xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            BUILT ON STRENGTH.{' '}
            <span className="text-gradient-steel block sm:inline">
              DELIVERED WITH{' '}
              <span className="text-forge-500">CONFIDENCE.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg"
          >
            Your trusted partner for premium steel products, reliable supply and industrial
            solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onExploreProducts();
              }}
              className="group inline-flex items-center gap-2.5 rounded bg-forge-500 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-xl shadow-forge-500/25 transition-all hover:bg-forge-600 hover:shadow-forge-500/40"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#quote"
              className="inline-flex items-center gap-2.5 rounded border border-steel-400/30 bg-charcoal-900/75 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-forge-500/70 hover:bg-charcoal-800"
            >
              Request a Quote
            </a>
          </motion.div>

          {/* Interactive 3D Hint Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-3 text-xs text-steel-400"
          >
            <span className="inline-flex items-center gap-1.5 rounded border border-metallic bg-charcoal-900/70 px-3 py-1.5 backdrop-blur-sm">
              <Box className="h-3.5 w-3.5 text-forge-400" />
              Move cursor to shift 3D view &bull; Click any floating steel profile to inspect
            </span>
            {active3DAsset && (
              <span className="inline-flex items-center gap-1.5 rounded border border-forge-500/50 bg-forge-500/10 px-3 py-1.5 text-forge-300">
                <Sparkles className="h-3.5 w-3.5" />
                Selected: {active3DAsset}
              </span>
            )}
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Us"
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 animate-bounce rounded-full border border-metallic bg-charcoal-900/80 p-2 text-steel-300 transition hover:border-forge-500 hover:text-white"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
};
