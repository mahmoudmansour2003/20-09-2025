import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  options?: Record<string, any>;
  productId?: number; // Add product ID for backend integration
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity: number, options?: Record<string, any>) => void;
  removeFromCart: (itemId: string, options?: Record<string, any>) => void;
  updateQuantity: (itemId: string, quantity: number, options?: Record<string, any>) => void;
  clearCart: () => void;
  getCartCount: () => number;
  getCartTotal: () => number;
  isCartEmpty: () => boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('horizop-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
      } catch (error) {
        console.error('Failed to parse saved cart:', error);
        localStorage.removeItem('horizop-cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('horizop-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity: number, options?: Record<string, any>) => {
    setCart(prev => {
      const idx = prev.findIndex(
        i => i.id === item.id && JSON.stringify(i.options) === JSON.stringify(options)
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += quantity;
        if (updated[idx].quantity <= 0) {
          return updated.filter((_, i) => i !== idx);
        }
        return updated;
      }
      return [...prev, { ...item, quantity, options }];
    });
  };

  const removeFromCart = (itemId: string, options?: Record<string, any>) => {
    setCart(prev => prev.filter(
      item => !(item.id === itemId && JSON.stringify(item.options) === JSON.stringify(options))
    ));
  };

  const updateQuantity = (itemId: string, quantity: number, options?: Record<string, any>) => {
    setCart(prev => {
      const idx = prev.findIndex(
        i => i.id === itemId && JSON.stringify(i.options) === JSON.stringify(options)
      );
      if (idx > -1) {
        const updated = [...prev];
        if (quantity <= 0) {
          return updated.filter((_, i) => i !== idx);
        }
        updated[idx].quantity = quantity;
        return updated;
      }
      return prev;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('horizop-cart');
  };

  const getCartCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  const getCartTotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const isCartEmpty = () => cart.length === 0;

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      getCartCount, 
      getCartTotal, 
      isCartEmpty 
    }}>
      {children}
    </CartContext.Provider>
  );
}; 