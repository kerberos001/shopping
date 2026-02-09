import { create } from "zustand";
import { CATEGORIES, SelectedOptionType } from "../constans/constans";

interface FlowState {
    showLists: boolean;
    showNewItems: boolean;
    selectedListId: number;
    selectedOption: SelectedOptionType;
    setShowLists: (showLists: boolean) => void;
    setSelectedListId: (id: number) => void;
    setShowNewItems: () => void;
    setSelectedOption: (option: SelectedOptionType) => void;
}

export const useFlowStore = create<FlowState>((set) => ({
    showLists: false,
    showNewItems: false,
    selectedOption: CATEGORIES,
    selectedListId: 0,
    setShowLists: (showLists: boolean) => set({ showLists }),
    setSelectedListId: (id: number) => set({ selectedListId: id }),
    setShowNewItems: () => set((state) => ({ showNewItems: !state.showNewItems })),
    setSelectedOption: (option: SelectedOptionType) => set({ selectedOption: option }),
}));