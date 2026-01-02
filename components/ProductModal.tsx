import React, { useState } from 'react';
import { X, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../data';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import SizeGuideModal from './SizeGuideModal';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const SIZES = ['S', 'M', 'L', 'XL'];

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) return null;

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    showToast(`${product.name} (Розмір ${selectedSize}) додано до кошика`);
    onClose();
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id, product.name);
  };

  return (
    <>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
        <div 
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <div className="relative bg-brand-black w-full max-w-4xl rounded-sm overflow-hidden border border-white/10 flex flex-col md:flex-row shadow-2xl max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible animate-scale-in">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white hover:bg-white hover:text-black rounded-full transition-colors"
          >
            <X size={20} />
          </button>

          {/* Image Section */}
          <div className="w-full md:w-1/2 aspect-[3/4] md:aspect-auto bg-gray-900">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
            <div className="mb-6">
              <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">{product.category}</span>
              <div className="flex justify-between items-start mt-2">
                  <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-2 leading-none">{product.name}</h2>
              </div>
              <p className="text-2xl font-bold text-white">{product.price} ₴</p>
            </div>

            <div className="mb-8">
              <p className="text-gray-400 leading-relaxed text-sm">
                {product.description}
              </p>
            </div>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold uppercase tracking-widest text-white">Розмір</span>
                <button 
                  onClick={() => setShowSizeGuide(true)}
                  className="text-xs text-gray-500 underline hover:text-white"
                >
                  Таблиця розмірів
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border text-sm font-bold transition-all ${
                      selectedSize === size
                        ? 'bg-white text-black border-white'
                        : 'border-gray-700 text-gray-400 hover:border-white hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group"
              >
                  <ShoppingBag size={20} />
                  В кошик
              </button>
              <button 
                  onClick={handleToggleWishlist}
                  className={`w-16 flex items-center justify-center border transition-all ${
                      isLiked 
                      ? 'border-red-600 text-red-600 hover:bg-red-600 hover:text-white' 
                      : 'border-gray-700 text-white hover:border-white'
                  }`}
              >
                  <Heart size={24} className={isLiked ? 'fill-current' : ''} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <SizeGuideModal 
        isOpen={showSizeGuide} 
        onClose={() => setShowSizeGuide(false)} 
      />
    </>
  );
};

export default ProductModal;