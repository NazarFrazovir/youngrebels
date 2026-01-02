import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import FadeIn from './components/FadeIn'; // Import FadeIn
import SearchOverlay from './components/SearchOverlay'; // Import Search
import UserDrawer from './components/UserDrawer'; // Import UserDrawer
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider, useWishlist } from './context/WishlistContext'; // Import Wishlist
import { OrderProvider } from './context/OrderContext'; // Import OrderProvider
import { ArrowRight, Heart } from 'lucide-react';
import { PRODUCTS, Product } from './data';

// Collection of urban/dark/streetwear images
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Original
  "https://images.unsplash.com/photo-1517404215738-15263e9f9178?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Skate park
  "https://images.unsplash.com/photo-1532299882253-33df49c4f699?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Concrete/Shadows
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Model colorful
  "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Guy in hoodie profile
  "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Urban night
];

const AppContent: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const { wishlistIds } = useWishlist();

  // Select a random image only once when the component mounts (refreshes)
  const randomHeroImage = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * HERO_IMAGES.length);
    return HERO_IMAGES[randomIndex];
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const filteredProducts = useMemo(() => {
    switch (filter) {
      case 'new':
        return PRODUCTS.filter(p => p.isNew);
      case 'hoodie':
        return PRODUCTS.filter(p => p.category === 'Hoodie');
      case 'zip':
        return PRODUCTS.filter(p => p.category === 'Zip Hoodie');
      case 'favorites':
        return PRODUCTS.filter(p => wishlistIds.includes(p.id));
      default:
        return PRODUCTS;
    }
  }, [filter, wishlistIds]);

  const filters = [
    { id: 'all', label: 'Всі' },
    { id: 'hoodie', label: 'Худі' },
    { id: 'zip', label: 'Зіп-худі' },
    { id: 'new', label: 'Новинки' },
    { id: 'favorites', label: 'Улюблені' },
  ];

  return (
    <div className="min-h-screen bg-brand-black text-white font-sans selection:bg-white selection:text-black flex flex-col">
      <Navbar 
        onSearchClick={() => setIsSearchOpen(true)} 
        onUserClick={() => setIsUserOpen(true)}
      />
      
      <CartDrawer />
      
      <UserDrawer 
        isOpen={isUserOpen}
        onClose={() => setIsUserOpen(false)}
      />

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      
      <SearchOverlay 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)}
        onProductSelect={(product) => setSelectedProduct(product)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
             <img 
               src={randomHeroImage}
               alt="Hero Background" 
               className="w-full h-full object-cover opacity-40 grayscale transition-opacity duration-1000"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-black/20 to-black/60"></div>
          </div>

          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
            <FadeIn direction="down" delay={100}>
              <h2 className="text-sm md:text-base uppercase tracking-[0.4em] text-white/80 mb-6 border-b border-white/20 pb-4 inline-block">
                Est. 2024
              </h2>
            </FadeIn>
            
            <FadeIn delay={300}>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-8 leading-none drop-shadow-2xl">
                Young<br /><span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">Rebels</span>
              </h1>
            </FadeIn>

            <FadeIn delay={500}>
              <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Одяг для тих, хто створює власні правила. Лімітована колекція вже доступна.
              </p>
            </FadeIn>

            <FadeIn delay={700}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button 
                  onClick={() => scrollToSection('shop')}
                  className="w-full sm:w-auto px-10 py-4 bg-white text-black font-black uppercase tracking-wider text-sm hover:bg-gray-200 transition-all transform hover:-translate-y-1 flex items-center justify-center"
                >
                  До магазину
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="w-full sm:w-auto px-10 py-4 border border-white text-white font-black uppercase tracking-wider text-sm hover:bg-white hover:text-black transition-all transform hover:-translate-y-1"
                >
                  Про бренд
                </button>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Marquee/Banner Section */}
        <section className="py-12 bg-white text-black overflow-hidden whitespace-nowrap border-y border-black">
          <div className="inline-flex animate-marquee">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-4xl md:text-6xl font-black uppercase tracking-tighter mx-8">
                Be a Rebel • Stay Young • 
              </span>
            ))}
          </div>
        </section>

        {/* Shop Section */}
        <section id="shop" className="py-24 px-4 bg-brand-black">
          <div className="max-w-7xl mx-auto">
            <FadeIn direction="left">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                  <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">Колекція</h3>
                  <p className="text-gray-400">Обери свій стиль</p>
                </div>
              </div>
            </FadeIn>

            {/* Filters */}
            <FadeIn direction="up" delay={200}>
              <div className="flex flex-wrap gap-4 mb-12 border-b border-white/10 pb-4">
                {filters.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      className={`px-6 py-2 text-sm font-bold uppercase tracking-widest border transition-all rounded-sm flex items-center gap-2 ${
                        filter === f.id
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-gray-500 border-transparent hover:border-gray-800 hover:text-white'
                      }`}
                    >
                      {f.id === 'favorites' && <Heart size={14} className={filter === 'favorites' ? 'fill-black' : ''} />}
                      {f.label}
                    </button>
                ))}
              </div>
            </FadeIn>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <FadeIn key={product.id} delay={index * 100} fullWidth>
                    <ProductCard 
                      product={product} 
                      onOpenModal={setSelectedProduct}
                    />
                  </FadeIn>
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-gray-500">
                  {filter === 'favorites' ? (
                    <div className="flex flex-col items-center">
                        <Heart size={48} className="mb-4 opacity-20" />
                        <p className="text-lg uppercase tracking-widest mb-2">Список бажань порожній</p>
                        <button onClick={() => setFilter('all')} className="text-sm underline hover:text-white">Переглянути всі товари</button>
                    </div>
                  ) : (
                    <p className="text-lg uppercase tracking-widest">Товарів в цій категорії поки немає</p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-16 text-center md:hidden">
              <button 
                onClick={() => setFilter('all')}
                className="px-8 py-3 border border-white/20 text-white uppercase tracking-widest text-sm hover:border-white transition-colors"
              >
                Переглянути все
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Contact Section */}
        <ContactSection />

      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ToastProvider>
      <WishlistProvider>
        <OrderProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </OrderProvider>
      </WishlistProvider>
    </ToastProvider>
  );
};

export default App;