// Verifica que la ruta sea correcta según tu carpeta 'pages'
import styles from './ShoppingStore.module.scss';
import { useEffect, useState } from 'react';
import MainLayout from "../layout/MainLayout";
import ShoppingItem from '../components/ShoppingItem';
import { createShoppingList, deleteShoppingList, fetchShoppingLists } from '../services/ShoppingList.services';
import { useFlowStore } from '../stores/Flow.store';
import { createItem, deleteItem, fetchItems, toggleItemStatus } from '../services/Item.services';
import AddItemForm from '../components/AddItemForm';
import { IS_DESKTOP, ITEMS } from '../constans/constans';




function ShoppingStore() {

  const { showLists, selectedListId, showNewItems, selectedOption, setShowNewItems, setSelectedOption } = useFlowStore();
  
    
    // Estado para los datos de todas las listas
  const [allLists, setAllLists] = useState([]);
  const [allItems, setAllItems] = useState([]);


    // Obtener los ítems de la lista seleccionada actualmente
    
    const currentCategory = allLists.find(c => c.id === selectedListId);

  // Función para marcar completado dentro de la lista específica
  const toggleItem = (itemId) => {
    const updatedList = allItems.map(item => 
      item.id === itemId ? { ...item, isBought: !item.isBought } : item
    );
    const updatedItem = async () => {
      await toggleItemStatus(selectedListId, itemId);
      setAllItems(updatedList);
    }
    updatedItem();
    
  };

  const onDelete = (itemId) => {
    const updatedList = allItems.filter(item => item.id !== itemId);
    const deleteItemFromServer = async () => {
      await deleteItem(selectedListId, itemId);
      setAllItems(updatedList);
    }
    deleteItemFromServer();
    
  };

  const onAdd = (name, quantity) => {
    const newItem = async () => {
      const createdItem = await createItem(selectedListId, { name, quantity, isBought: false });
      setAllItems([...allItems, createdItem]);
      setShowNewItems(false); // Cierra el formulario después de agregar
    }
    newItem();
    
  };

  const onAddList = (name) => {
    const newList = async () => {
      const createdList = await createShoppingList({ name });
      setAllLists([...allLists, createdList]);
      setShowNewItems(false); // Cierra el formulario después de agregar
    }
    newList();
    
  };

  const onDeleteShopping = (listId) => {
    const confirmDelete = async () => {
      await deleteShoppingList(listId);
      const updatedLists = allLists.filter(list => list.id !== listId);
      setAllLists(updatedLists);
    }  
    
    confirmDelete();
    
  }

  const loadDataShoppingLists = async () => {
    const data = await fetchShoppingLists();
    console.log('Fetched shopping lists:', data);
    setAllLists(data);
  } 

  const showNewItemsHandler = () => {
    setShowNewItems(true);
    setSelectedOption(ITEMS); // Establece que queremos mostrar el formulario para agregar items  
  }
  
  useEffect(() => { 
    console.log('Show Lists changed:', showLists);
    if (showLists && !IS_DESKTOP) {
      loadDataShoppingLists();
    }

  }, [showLists]);

  useEffect(() => {
    const loadItems = async () => {
          const data = await fetchItems(selectedListId);
          console.log(`Fetched items for list ${selectedListId}:`, data);
          setAllItems(data);
        }  
    
    if (selectedListId) {        
        loadItems();
      } 

  }, [selectedListId]);


useEffect(() => {
  if ( IS_DESKTOP ) {
    loadDataShoppingLists(); 
  }
}, []);



  return (
    <MainLayout categories={allLists} onDeleteList={onDeleteShopping} >
      <header>
        <h1>{currentCategory?.name}</h1>
        {allItems.length > 0 && 
        (<button className={styles.webAddBtn} onClick={showNewItemsHandler}>
          + Add Item
        </button>
        ) 
      }
        
      </header>
      
      {showNewItems && (<AddItemForm onAdd={selectedOption === ITEMS ? onAdd : onAddList } 
      titleModal={selectedOption === ITEMS ? "Add New Item" : "Add New List"}  /> )}

      <div style={{ marginTop: '2rem' }}>
        {allItems.length > 0 ? (
          allItems.map(item => (
            <ShoppingItem 
              key={item.id} 
              item={item} 
              onToggle={toggleItem}
              onDelete={onDelete} 
            />
          ))
        ) : (
          /* Un mensaje de estado vacío más robusto */
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>🛒</span>
          <p>No items in this list yet.</p>
          { selectedListId > 0 && (
            <button onClick={showNewItemsHandler}>Add your first item</button>
          )}
        </div>
        )}
      </div>
      
    </MainLayout>
  );
}   

export default ShoppingStore;