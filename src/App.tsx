import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProductCatalogue } from './components/products/ProductCatalogue';
import { IndustriesSection } from './components/sections/IndustriesSection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';
import { QuoteSection } from './components/sections/QuoteSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { ProductCategory } from './types';

#kjfndfn

export const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [preselectedProduct, setPreselectedProduct] = useState<string>('TMT Reinforcement Bars');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestPrice = (productName: string) => {
    setPreselectedProduct(productName);
    scrollToSection('quote');
  };

  const handleSelectProductFrom3D = (productName: string) => {
    setPreselectedProduct(productName);
    setActiveCategory('All');
    scrollToSection('products');
  };

  return (
    <div className="min-h-screen bg-charcoal-950 text-steel-100">
      <Navbar />

      <main>
        <HeroSection
          onExploreProducts={() => scrollToSection('products')}
          onSelectProductFrom3D={handleSelectProductFrom3D}
        />

        <AboutSection />

        <ProductCatalogue
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onRequestPrice={handleRequestPrice}
        />

        <IndustriesSection onSelectIndustryProduct={handleRequestPrice} />

        <WhyChooseUsSection />

        <QuoteSection preselectedProduct={preselectedProduct} />

        <ContactSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />
    </div>
  );
};

export default App;
