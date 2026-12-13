import React, { useState, useSyncExternalStore } from 'react';

export const AppContext = React.createContext([null, () => {}]);

function subscribe(onChange) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

function getStoredCart() {
  try { return window.localStorage.getItem('woo-next-cart'); }
  catch { return null; }
}

export function AppProvider({ children }) {
  const savedCart = useSyncExternalStore(subscribe, getStoredCart, () => null);
  const [cart, setCart] = useState(undefined);
  let restoredCart = null;
  try { restoredCart = JSON.parse(savedCart); } catch { /* Ignore invalid saved carts. */ }
  return (
    <AppContext.Provider value={[cart === undefined ? restoredCart : cart, setCart]}>
      {children}
    </AppContext.Provider>
  );
}
