import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from './types';

interface StoreContextType {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, quantity: number, color: string, size?: string) => void;
  removeFromCart: (productId: string, color: string, size?: string) => void;
  updateCartQuantity: (productId: string, color: string, size: string | undefined, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCart: (product: Product, color: string, size?: string) => void;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('nova_cart');
      const savedWishlist = localStorage.getItem('nova_wishlist');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (error) {
      console.error('Error loading stored cart or wishlist:', error);
    }
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('nova_cart', JSON.stringify(cart));
  }, [cart]);

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem('nova_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Global toast helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);
    return () => clearTimeout(timer);
  };

  const addToCart = (product: Product, quantity: number, color: string, size?: string) => {
    if (!product.inStock) {
      showToast(`${product.name} is currently out of stock.`, 'error');
      return;
    }

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        showToast(`Updated ${product.name} quantity in your cart.`);
        return newCart;
      } else {
        showToast(`Added ${product.name} to your cart.`);
        return [...prevCart, { product, quantity, selectedColor: color, selectedSize: size }];
      }
    });
  };

  const removeFromCart = (productId: string, color: string, size?: string) => {
    setCart((prevCart) => {
      const itemToRemove = prevCart.find(
        (item) =>
          item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (itemToRemove) {
        showToast(`Removed ${itemToRemove.product.name} from cart.`, 'info');
      }
      return prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      );
    });
  };

  const updateCartQuantity = (
    productId: string,
    color: string,
    size: string | undefined,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed ${product.name} from wishlist.`, 'info');
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        showToast(`Added ${product.name} to wishlist.`);
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const moveToCart = (product: Product, color: string, size?: string) => {
    // Add to cart
    addToCart(product, 1, color, size);
    // Remove from wishlist
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== product.id));
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        moveToCart,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useCart must be used within a StoreProvider');
  }
  return {
    cart: context.cart,
    addToCart: context.addToCart,
    removeFromCart: context.removeFromCart,
    updateCartQuantity: context.updateCartQuantity,
    clearCart: context.clearCart,
    toast: context.toast,
    showToast: context.showToast,
  };
};

export const useWishlist = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useWishlist must be used within a StoreProvider');
  }
  return {
    wishlist: context.wishlist,
    toggleWishlist: context.toggleWishlist,
    isInWishlist: context.isInWishlist,
    moveToCart: context.moveToCart,
  };
};
