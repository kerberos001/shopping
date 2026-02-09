import { create } from "zustand";

import { Item } from "../models/Item";
import { ShoppingList } from "../models/ShoppingList";


interface ShoppingItemState {
    shoppingLists: ShoppingList;
    setName: (name: string) => void;
    addItem: (item: Item) => void;
    removeItem: (itemId: number) => void;
    updateItem: (item: Item) => void;
    clear: () => void;

}

export const useShoppingItemStore = create<ShoppingItemState>((set, get) => ({
    shoppingLists: { id: 0, name: "", items: [] },


    setName: (name: string) => set((state) => ({
        shoppingLists: { ...state.shoppingLists, name },
    })),
    addItem: (item: Item) => set((state) => ({
        shoppingLists: { ...state.shoppingLists, items: [...state.shoppingLists.items, item.name] },
    })),
    removeItem: (itemId: number) => set((state) => ({
        shoppingLists: { ...state.shoppingLists, items: state.shoppingLists.items.filter((_, index) => index !== itemId) },
    })),
    updateItem: (item: Item) => set((state) => ({
        shoppingLists: {
            ...state.shoppingLists,
            items: state.shoppingLists.items.map((itemName, index) =>
                index === item.id ? item.name : itemName
            ),
        },
    })),
    clear: () => set(() => ({
        shoppingLists: { id: 0, name: "", items: [] },
    })),    



})); 