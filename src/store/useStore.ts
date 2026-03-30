import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type MenuItem, mockMenuItems } from '../data/mockData';

export type { MenuItem };

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Completed';

export interface ReservationDetails {
  date: string;
  time: string;
  guests: number;
  name: string;
  contact: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  reservation?: ReservationDetails;
  createdAt: string;
}

export interface Reservation extends ReservationDetails {
  id: string;
  createdAt: string;
}

interface UserState {
  cart: CartItem[];
  orders: Order[];
  reservations: Reservation[];
  menuItems: MenuItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (reservation?: ReservationDetails) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addReservation: (reservation: ReservationDetails) => void;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (item: MenuItem) => void;
  removeMenuItem: (itemId: string) => void;
}

export const useStore = create<UserState>()(
  persist(
    (set, get) => ({
      cart: [],
      orders: [],
      reservations: [],
      menuItems: mockMenuItems,

      addToCart: (item) => {
        set((state) => {
          const existingItem = state.cart.find((c) => c.id === item.id);
          if (existingItem) {
            return {
              cart: state.cart.map((c) =>
                c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
              ),
            };
          }
          return { cart: [...state.cart, { ...item, quantity: 1 }] };
        });
      },

      removeFromCart: (itemId) => {
        set((state) => ({
          cart: state.cart.filter((c) => c.id !== itemId),
        }));
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity < 1) return;
        set((state) => ({
          cart: state.cart.map((c) =>
            c.id === itemId ? { ...c, quantity } : c
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      placeOrder: (reservation) => {
        const state = get();
        if (state.cart.length === 0 && !reservation) return;

        const total = state.cart.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );

        const newOrder: Order = {
          id: Math.random().toString(36).substring(2, 9),
          items: state.cart,
          total,
          status: 'Pending',
          reservation,
          createdAt: new Date().toISOString(),
        };

        const updates: Partial<UserState> = {
          orders: [newOrder, ...state.orders],
          cart: [],
        };

        if (reservation) {
          updates.reservations = [
            {
              id: Math.random().toString(36).substring(2, 9),
              ...reservation,
              createdAt: new Date().toISOString(),
            },
            ...state.reservations,
          ];
        }

        set((prevState) => ({ ...prevState, ...updates }));
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        }));
      },

      addReservation: (reservation) => {
        set((state) => ({
          reservations: [
            {
              id: Math.random().toString(36).substring(2, 9),
              ...reservation,
              createdAt: new Date().toISOString(),
            },
            ...state.reservations,
          ],
        }));
      },

      addMenuItem: (item) => {
        set((state) => ({
          menuItems: [
            {
              ...item,
              id: Math.random().toString(36).substring(2, 9),
            },
            ...state.menuItems,
          ],
        }));
      },

      updateMenuItem: (updatedItem) => {
        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === updatedItem.id ? updatedItem : item
          ),
        }));
      },

      removeMenuItem: (itemId) => {
        set((state) => ({
          menuItems: state.menuItems.filter((i) => i.id !== itemId),
        }));
      },
    }),
    {
      name: 'restaurant-saas-storage',
    }
  )
);

