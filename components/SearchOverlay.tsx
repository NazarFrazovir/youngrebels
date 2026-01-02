import React, { useState, useEffect, useRef } from 'react';
import { X, Search, ArrowRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS, Product } from '../data';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onProductSelect: (product: Product) => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose, onProductSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Live search logic
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const filtered = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  const handleProductClick = (product: Product) => {
    onProductSelect(product);
    onClose();
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] bg-brand-black/95 backdrop-blur-md animate-fade-in flex flex-col">
      {/* Header */}
      <div className="px-4 py-6 md:px-8 flex justify-end">
        <button 
          onClick={onClose}
          className="p-2 rounded-full border border-white/10 hover:bg-white hover:text-black hover:border-white transition-all text-white"
        >
          <X size={24} />
        </button>
      </div>

      {/* Search Input Area */}
      <div className="max-w-4xl mx-auto w-full px-4 md:px-8 mt-10">
        <div className="relative border-b-2 border-white/20 focus-within:border-white transition-colors pb-4">
          <Search className="absolute left-0 top-1 text-gray-500" size={32} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Що шукаєш, бунтар?"
            className="w-full bg-transparent pl-12 text-3xl md:text-5xl font-black uppercase tracking-tighter text-white placeholder:text-gray-700 focus:outline-none"
          />
        </div>
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto mt-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto pb-20">
          
          {query === '' && (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-sm uppercase tracking-widest mb-4">Популярні запити</p>
              <div className="flex flex-wrap justify-center gap-4">
                {['Hoodie', 'Zip', 'Black', 'Oversize'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-6 py-2 border border-white/10 rounded-full hover:border-white hover:text-white transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query !== '' && results.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-xl">Ми нічого не знайшли за запитом "<span className="text-white">{query}</span>"</p>
              <p className="mt-2 text-sm">Спробуй змінити запит або переглянь каталог.</p>
            </div>
          )}

          {results.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {results.map((product, index) => (
                <div 
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="group cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="aspect-[3/4] bg-gray-900 overflow-hidden relative mb-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute bottom-4 right-4 bg-white text-black p-2 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                  <h3 className="font-bold text-white uppercase tracking-tighter text-lg">{product.name}</h3>
                  <p className="text-gray-400">{product.price} ₴</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;