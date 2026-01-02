import React from 'react';
import { ShoppingBag, Heart, Eye } from 'lucide-react';
import { Product } from '../data';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenModal }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isLiked = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  return (
    <div className="group relative cursor-pointer" onClick={() => onOpenModal(product)}>
      <div className="aspect-[3/4] w-full overflow-hidden bg-gray-900 relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
        
        {/* Badges */}
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-white text-black text-xs font-bold px-3 py-1 uppercase tracking-widest">
            New Drop
          </div>
        )}

        {/* Hover Actions */}
        <div className="absolute right-4 top-4 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            className={`p-3 transition-colors ${
              isLiked 
                ? 'bg-white text-red-600 hover:bg-gray-100' 
                : 'bg-white text-black hover:bg-gray-200'
            }`}
            onClick={handleWishlistClick}
          >
            <Heart size={20} className={isLiked ? 'fill-current' : ''} />
          </button>
          <button 
            className="bg-brand-black p-3 text-white hover:bg-gray-800 transition-colors"
            onClick={(e) => { e.stopPropagation(); onOpenModal(product); }}
          >
            <Eye size={20} />
          </button>
        </div>

        {/* Quick Add Overlay on Mobile/Desktop */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
             <button 
                className="w-full bg-white text-black font-bold uppercase py-3 tracking-widest hover:bg-gray-200 text-sm"
             >
                Швидкий перегляд
             </button>
        </div>
      </div>

      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm text-gray-400 uppercase tracking-wide">{product.category}</h3>
          <h2 className="text-lg font-bold text-white uppercase tracking-tighter mt-1 group-hover:text-gray-300 transition-colors">{product.name}</h2>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-lg font-medium text-white">{product.price} ₴</p>
          {isLiked && <Heart size={14} className="text-red-500 fill-red-500 mt-1 md:hidden" />}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;