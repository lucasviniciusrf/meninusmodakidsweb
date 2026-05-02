import { useState, useEffect, useCallback } from 'react';
import { getCart, getCartCount, getCartTotal, addToCart, removeFromCart, updateCartQuantity, clearCart } from './cartStore';

export function useCart() {
  const [items, setItems] = useState(getCart());
  const [count, setCount] = useState(getCartCount());
  const [total, setTotal] = useState(getCartTotal());

  const refresh = useCallback(() => {
    setItems(getCart());
    setCount(getCartCount());
    setTotal(getCartTotal());
  }, []);

  useEffect(() => {
    window.addEventListener('cart-updated', refresh);
    return () => window.removeEventListener('cart-updated', refresh);
  }, [refresh]);

  return {
    items,
    count,
    total,
    addToCart: (product, size, color, qty) => { addToCart(product, size, color, qty); refresh(); },
    removeFromCart: (index) => { removeFromCart(index); refresh(); },
    updateQuantity: (index, qty) => { updateCartQuantity(index, qty); refresh(); },
    clearCart: () => { clearCart(); refresh(); },
  };
}