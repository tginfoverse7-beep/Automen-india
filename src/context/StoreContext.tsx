import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ServiceItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  desc?: string;
  image?: string;
};

export type VehicleDetails = {
  brand: string;
  model: string;
  year: string;
  fuel: string;
  transmission: string;
};

export type CartItem = ServiceItem & {
  quantity: number;
};

interface StoreContextType {
  location: string;
  setLocation: (loc: string) => void;
  vehicle: VehicleDetails | null;
  setVehicle: (vehicle: VehicleDetails | null) => void;
  cart: CartItem[];
  addToCart: (service: ServiceItem) => void;
  removeFromCart: (serviceId: string) => void;
  updateQuantity: (serviceId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [location, setLocation] = useState<string>('Delhi NCR');
  const [vehicle, setVehicle] = useState<VehicleDetails | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (service: ServiceItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === service.id);
      if (existing) {
        return prev.map((item) =>
          item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const removeFromCart = (serviceId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const updateQuantity = (serviceId: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === serviceId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty > 0 ? newQty : 0 };
        }
        return item;
      }).filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider value={{ location, setLocation, vehicle, setVehicle, cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
