import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Search, User, Skull } from 'lucide-react';
import { NavItem } from '../types';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onSearchClick: () => void;
  onUserClick: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Головна', href: '#home' },
  { label: 'Магазин', href: '#shop' },
  { label: 'Колекції', href: '#shop' }, // Redirect to shop as collections section is not separate yet
  { label: 'Про нас', href: '#about' },
];

const Navbar: React.FC<NavbarProps> = ({ onSearchClick, onUserClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { openCart, itemsCount } = useCart();

  // Handle scroll effect for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // Calculate offset for fixed header (approx 80px)
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-full">
          
          {/* Mobile Menu Button - Left */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-300 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo - Center on Mobile, Left on Desktop */}
          <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none md:justify-start">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 group"
            >
              {/* Logic: Try to load logo.png, if fail, show Skull icon */}
              {!imgError ? (
                <img 
                  src="./logo.png" 
                  alt="YoungRebels Logo" 
                  className="h-12 w-auto md:h-14 transition-transform group-hover:scale-105"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex items-center gap-2">
                   <Skull className="h-10 w-10 text-white" strokeWidth={1.5} />
                   <span className="text-2xl font-extrabold tracking-tighter text-white uppercase select-none">
                    Young<span className="text-gray-400">Rebels</span>.
                  </span>
                </div>
              )}
            </a>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Icons - Right */}
          <div className="flex items-center space-x-5 text-white">
            <button 
              onClick={onSearchClick}
              className="hover:text-gray-300 transition-colors hidden sm:block"
            >
              <Search size={22} />
            </button>
            <button 
              onClick={onUserClick}
              className="hover:text-gray-300 transition-colors hidden sm:block"
            >
              <User size={22} />
            </button>
            <button 
              onClick={openCart}
              className="hover:text-gray-300 transition-colors relative group"
            >
              <ShoppingBag size={22} />
              {itemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-bounce-short">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/95 z-40 md:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ top: '0', height: '100vh', paddingTop: '80px' }}
      >
         <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 left-4 text-white hover:text-gray-300 focus:outline-none"
          >
            <X size={24} />
          </button>
          
        <div className="flex flex-col items-center justify-center h-full space-y-8 pb-20">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-3xl font-black text-white uppercase tracking-widest hover:text-gray-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex space-x-8 mt-12">
             <button onClick={() => { setIsOpen(false); onSearchClick(); }} className="text-white hover:text-gray-400"><Search size={32} /></button>
             <button onClick={() => { setIsOpen(false); onUserClick(); }} className="text-white hover:text-gray-400"><User size={32} /></button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;