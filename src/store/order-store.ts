"use client";

import { create } from "zustand";
import { HERO_COMBOS, MenuItem } from "@/data/mcd-data";

export interface CartItem {
  item: MenuItem;
  qty: number;
  note?: string;
}

interface OrderState {
  items: CartItem[];
  deliveryMode: "mcdelivery" | "pickup";
  soundEnabled: boolean;
  activeSection: string;
  lastAddedTimestamp: number;
  lastAddedId: string | null;
  lastAddedName: string | null;
  addItem: (item: MenuItem, note?: string) => void;
  undoLastAdded: () => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearOrder: () => void;
  setDeliveryMode: (mode: "mcdelivery" | "pickup") => void;
  toggleSound: () => void;
  setActiveSection: (sectionId: string) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  items: [
    {
      item: HERO_COMBOS[0].item,
      qty: 1,
      note: "Small Fries + Small Coca-Cola",
    },
  ],
  deliveryMode: "mcdelivery",
  soundEnabled: false,
  activeSection: "hero",
  lastAddedTimestamp: 0,
  lastAddedId: null,
  lastAddedName: null,

  addItem: (item, note) =>
    set((state) => {
      const existing = state.items.find((ci) => ci.item.id === item.id);
      const nextItems = existing
        ? state.items.map((ci) =>
            ci.item.id === item.id
              ? { ...ci, qty: ci.qty + 1, note: note ?? ci.note }
              : ci
          )
        : [...state.items, { item, qty: 1, note }];
      return {
        items: nextItems,
        lastAddedTimestamp: Date.now(),
        lastAddedId: item.id,
        lastAddedName: item.shortName,
      };
    }),

  undoLastAdded: () =>
    set((state) => {
      if (!state.lastAddedId) return state;
      return {
        items: state.items
          .map((ci) =>
            ci.item.id === state.lastAddedId
              ? { ...ci, qty: ci.qty - 1 }
              : ci
          )
          .filter((ci) => ci.qty > 0),
        lastAddedId: null,
        lastAddedName: null,
        lastAddedTimestamp: 0,
      };
    }),

  updateQty: (id, delta) =>
    set((state) => ({
      items: state.items
        .map((ci) =>
          ci.item.id === id ? { ...ci, qty: ci.qty + delta } : ci
        )
        .filter((ci) => ci.qty > 0),
    })),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((ci) => ci.item.id !== id),
    })),

  clearOrder: () => set({ items: [] }),
  setDeliveryMode: (mode) => set({ deliveryMode: mode }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setActiveSection: (sectionId) => set({ activeSection: sectionId }),
}));

export function computeOrderTotals(items: CartItem[]) {
  const totalPrice = items.reduce((acc, ci) => acc + ci.item.price * ci.qty, 0);
  const totalWeight = items.reduce(
    (acc, ci) => acc + ci.item.weightGrams * ci.qty,
    0
  );
  const totalKcal = items.reduce(
    (acc, ci) => acc + ci.item.nutrition.kalori * ci.qty,
    0
  );
  const totalQty = items.reduce((acc, ci) => acc + ci.qty, 0);
  const myMPoints = Math.max(10, Math.round(totalPrice / 1000));
  return { totalPrice, totalWeight, totalKcal, totalQty, myMPoints };
}
