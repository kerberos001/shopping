import { api } from "./api";
import { ShoppingList } from "../models/ShoppingList";
import { API_PATHS } from "./endpoints";

export const fetchShoppingLists = async (): Promise<ShoppingList[]> => {
    const response = await api.get<ShoppingList[]>(API_PATHS.SHOPPING_LISTS);
    return response.data;
};

export const createShoppingList = async (shoppingList: ShoppingList): Promise<ShoppingList> => {
    const response = await api.post<ShoppingList>(API_PATHS.SHOPPING_LISTS, shoppingList);
    return response.data;
};

export const updateShoppingList = async (shoppingList: ShoppingList): Promise<ShoppingList> => {
    const response = await api.put<ShoppingList>(`${API_PATHS.SHOPPING_LISTS}/${shoppingList.id}`, shoppingList);
    return response.data;
};

export const deleteShoppingList = async (id: number): Promise<void> => {
    await api.delete(`${API_PATHS.SHOPPING_LISTS}/${id}`);
};
