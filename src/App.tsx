import { useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryBar from './components/CategoryBar';
import ProductShelf from './components/ProductShelf';
import PartnersSection from './components/PartnersSection';
import BrandsSection from './components/BrandsSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import type { Product } from './types/product';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="app">
      <Header />
      <main>
        <HeroBanner />
        <CategoryBar />
        <ProductShelf onProductClick={handleProductClick} />
        <PartnersSection />
        <ProductShelf showTabs={false} onProductClick={handleProductClick} />
        <PartnersSection />
        <BrandsSection />
        <ProductShelf showTabs={false} onProductClick={handleProductClick} />
        <Newsletter />
      </main>
      <Footer />
      <ProductModal product={selectedProduct} onClose={closeModal} />
    </div>
  );
}

export default App;
