import { api } from "./api";
import { Item } from "../models/Item";
import { API_PATHS } from "./endpoints";


export const fetchItems = async (listId: number): Promise<Item[]> => {
    const response = await api.get<Item[]>(`${API_PATHS.ITEMS}/${listId}`);
    return response.data;
};

export const createItem = async (id: number, item: Item): Promise<Item> => {
    const response = await api.post<Item>(`${API_PATHS.ITEMS}/${id}`, item);
    return response.data;
};          
export const updateItem = async (listId: number, item: Item): Promise<Item> => {
    const response = await api.put<Item>(`${API_PATHS.ITEMS}/${listId}/${item.id}`, item);
    return response.data;
};          
export const toggleItemStatus = async (listId: number, id: number): Promise<Item> => {
    const response = await api.put<Item>(`${API_PATHS.ITEMS}/${listId}/${id}${API_PATHS.STATUS}`);
    return response.data;
};          
export const deleteItem = async (listId: number, id: number): Promise<void> => {
    await api.delete(`${API_PATHS.ITEMS}/${listId}/${id}`);
};  