import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from './ToastContext';

interface WishlistContextType {
  wishlistIds: number[];
  addToWishlist: (productId: number, productName: string) => void;
  removeFromWishlist: (productId: number, productName: string) => void;
  toggleWishlist: (productId: number, productName: string) => void;
  isInWishlist: (productId: number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const { showToast } = useToast();

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('youngrebels_wishlist');
    if (saved) {
      try {
        setWishlistIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse wishlist", e);
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('youngrebels_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  const addToWishlist = (productId: number, productName: string) => {
    if (!wishlistIds.includes(productId)) {
      setWishlistIds(prev => [...prev, productId]);
      showToast(`${productName} додано до улюблених`, 'success');
    }
  };

  const removeFromWishlist = (productId: number, productName: string) => {
    setWishlistIds(prev => prev.filter(id => id !== productId));
    showToast(`${productName} видалено з улюблених`, 'info');
  };

  const toggleWishlist = (productId: number, productName: string) => {
    if (wishlistIds.includes(productId)) {
      removeFromWishlist(productId, productName);
    } else {
      addToWishlist(productId, productName);
    }
  };

  const isInWishlist = (productId: number) => wishlistIds.includes(productId);

  return (
    <WishlistContext.Provider value={{ 
      wishlistIds, 
      addToWishlist, 
      removeFromWishlist, 
      toggleWishlist, 
      isInWishlist 
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};