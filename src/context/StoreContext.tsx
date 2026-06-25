import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db } from '../lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { dbServices } from '../lib/services';
import toast from 'react-hot-toast';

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
  const cartRef = React.useRef<CartItem[]>([]);

  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  useEffect(() => {
    let unsubscribePrices: () => void;
    if (vehicle?.brand && vehicle?.model) {
      try {
        const docId = `${vehicle.brand}_${vehicle.model}`.replace(/\s+/g, '_');
        const docRef = doc(db, 'servicePrices', docId);
        unsubscribePrices = onSnapshot(docRef, (docSnap) => {
          let newPrices: Record<string, number> = {};
          if (docSnap.exists() && docSnap.data().prices) {
            newPrices = docSnap.data().prices;
          }
          
          const currentCart = cartRef.current;
          if (currentCart.length === 0) return;
          
          let updated = false;
          const newCart = currentCart.map(item => {
            const dbService = dbServices.find(s => s.id === item.id);
            const basePrice = dbService ? dbService.price : item.price;
            const newPrice = newPrices[item.id] !== undefined ? newPrices[item.id] : basePrice;
            if (item.price !== newPrice) {
              updated = true;
              return { ...item, price: newPrice };
            }
            return item;
          });
          
          if (updated) {
            setCart(newCart);
            toast.success('Service prices updated for selected vehicle.', { id: 'price-update' });
          }
        });
      } catch (error) {
        console.error("Error setting up dynamic price listener:", error);
      }
    } else {
      // Revert to base prices if no vehicle or partial vehicle selected
      const currentCart = cartRef.current;
      if (currentCart.length === 0) return;
      
      let updated = false;
      const newCart = currentCart.map(item => {
        const dbService = dbServices.find(s => s.id === item.id);
        const basePrice = dbService ? dbService.price : item.price;
        if (item.price !== basePrice) {
          updated = true;
          return { ...item, price: basePrice };
        }
        return item;
      });
      
      if (updated) {
        setCart(newCart);
        toast.success('Service prices updated for selected vehicle.', { id: 'price-update' });
      }
    }
    
    return () => {
      if (unsubscribePrices) unsubscribePrices();
    };
  }, [vehicle?.brand, vehicle?.model]);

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
