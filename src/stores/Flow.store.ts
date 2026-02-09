import { create } from "zustand";
import { CATEGORIES, SelectedOptionType } from "../constans/constans";

interface FlowState {
    showLists: boolean;
    showNewItems: boolean;
    selectedListId: number;
    selectedOption: SelectedOptionType;
    toggleShowLists: () => void;
    setSelectedListId: (id: number) => void;
    setShowNewItems: () => void;
    setSelectedOption: (option: SelectedOptionType) => void;
}

export const useFlowStore = create<FlowState>((set) => ({
    showLists: false,
    showNewItems: false,
    selectedOption: CATEGORIES,
    selectedListId: 0,
    toggleShowLists: () => set((state) => ({ showLists: !state.showLists })),
    setSelectedListId: (id: number) => set({ selectedListId: id }),
    setShowNewItems: () => set((state) => ({ showNewItems: !state.showNewItems })),
    setSelectedOption: (option: SelectedOptionType) => set({ selectedOption: option }),
}));