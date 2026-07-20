import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [couponUnlocked, setCouponUnlocked] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem('urbangroom_cart');
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (e) {
        console.error(e);
      }
    }
    const storedCoupon = localStorage.getItem('urbangroom_coupon_unlocked');
    if (storedCoupon) {
      setCouponUnlocked(JSON.parse(storedCoupon));
      setDiscountPercent(20);
    }
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem('urbangroom_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('urbangroom_coupon_unlocked', JSON.stringify(couponUnlocked));
  }, [couponUnlocked]);

  const addToCart = (product, quantity = 1, options = {}) => {
    setCartItems(prev => {
      if (options.isHamper) {
        return [...prev, {
          id: `hamper-${Date.now()}`,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: quantity,
          isHamper: true,
          hamperDetails: options.hamperDetails
        }];
      }

      const exists = prev.find(item => item.id === product.id && !item.isHamper);
      if (exists) {
        return prev.map(item => 
          (item.id === product.id && !item.isHamper) 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        const cleanPrice = typeof product.price === 'string'
          ? (parseInt(product.price.replace(/[^\d]/g, ''), 10) || 0)
          : product.price;

        return [...prev, {
          id: product.id,
          name: product.name,
          price: cleanPrice,
          image: product.image,
          quantity: quantity,
          isSubscription: options.isSubscription || false,
          frequency: options.frequency || 30
        }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const toggleSubscription = (id) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, isSubscription: !item.isSubscription } : item
    ));
  };

  const changeFrequency = (id, frequency) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, frequency } : item
    ));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const unlockCoupon = () => {
    setCouponUnlocked(true);
    setDiscountPercent(20);
  };

  // Calculations
  const cartSubtotal = cartItems.reduce((acc, item) => {
    let price = item.price;
    if (item.isSubscription) price = Math.floor(price * 0.9); // 10% subscription discount
    return acc + (price * item.quantity);
  }, 0);

  const cartDiscount = couponUnlocked ? Math.floor(cartSubtotal * (discountPercent / 100)) : 0;
  const cartShipping = cartItems.length > 0 && cartSubtotal > 1000 ? 0 : (cartItems.length > 0 ? 99 : 0);
  const cartTotal = cartSubtotal - cartDiscount + cartShipping;

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleSubscription,
      changeFrequency,
      clearCart,
      couponUnlocked,
      unlockCoupon,
      cartSubtotal,
      cartDiscount,
      cartShipping,
      cartTotal,
      discountPercent
    }}>
      {children}
    </CartContext.Provider>
  );
}
