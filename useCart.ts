import { useState, useCallback } from 'react';
import { CartItem, Cart } from '../types/cart';
import { Salad } from '../types/salad';

export const useCart = () => {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  const addToCart = useCallback((salad: Salad, quantity: number) => {
    setCart(prevCart => {
      // Create a unique key for items with variations
      const variationLabel = (salad as any).selectedVariation?.label || '';
      const itemKey = `${salad.id}-${variationLabel}`;
      
      const existingItemIndex = prevCart.items.findIndex(item => 
        item.id === salad.id && item.variationLabel === variationLabel
      );
      
      let newItems: CartItem[];
      
      if (existingItemIndex >= 0) {
        // Update existing item quantity
        newItems = prevCart.items.map((item, index) => 
          index === existingItemIndex 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        const newItem: CartItem = {
          id: salad.id,
          name: salad.name,
          price: salad.price || 0,
          quantity,
          image: salad.image,
          variationLabel
        };
        newItems = [...prevCart.items, newItem];
      }
      
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return { items: newItems, total };
    });
  }, []);

  const removeFromCart = useCallback((itemId: number) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(item => item.id !== itemId);
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return { items: newItems, total };
    });
  }, []);

  const updateQuantity = useCallback((itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCart(prevCart => {
      const newItems = prevCart.items.map(item => 
        item.id === itemId ? { ...item, quantity } : item
      );
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return { items: newItems, total };
    });
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart({ items: [], total: 0 });
  }, []);

  const getItemCount = useCallback(() => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart.items]);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemCount
  };
};

