// Simple cart store using localStorage
const CART_KEY = 'meninus_cart';

export function getCart() {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('cart-updated'));
}

export function addToCart(product, size, color, quantity = 1) {
  const items = getCart();
  const existingIndex = items.findIndex(
    i => i.product_id === product.id && i.size === size && i.color === color
  );
  if (existingIndex >= 0) {
    items[existingIndex].quantity += quantity;
  } else {
    items.push({
      product_id: product.id,
      product_name: product.name,
      image: product.images?.[0] || '',
      size,
      color,
      quantity,
      price: product.promotional_price || product.price,
      original_price: product.price,
    });
  }
  saveCart(items);
}

export function removeFromCart(index) {
  const items = getCart();
  items.splice(index, 1);
  saveCart(items);
}

export function updateCartQuantity(index, quantity) {
  const items = getCart();
  if (quantity <= 0) {
    items.splice(index, 1);
  } else {
    items[index].quantity = quantity;
  }
  saveCart(items);
}

export function clearCart() {
  saveCart([]);
}

export function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}