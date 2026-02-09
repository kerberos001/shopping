// src/App.jsx
import { useState } from 'react';
import MainLayout from './layout/MainLayout';
import ShoppingItem from './components/ShoppingItem';

const INITIAL_DATA = {
  1: [ // Weekly Groceries
    { id: 101, name: 'Milk', quantity: '2 cartons', completed: true },
    { id: 102, name: 'Eggs', quantity: '1 dozen', completed: false },
  ],
  2: [ // Party Supplies
    { id: 201, name: 'Chips', quantity: '3 bags', completed: false },
    { id: 202, name: 'Soda', quantity: '2 bottles', completed: false },
  ],
  3: [] // Hardware Store
};

const CATEGORIES = [
  { id: 1, name: 'Weekly Groceries', icon: '📂' },
  { id: 2, name: 'Party Supplies', icon: '🎉' },
  { id: 3, name: 'Hardware Store', icon: '🛠️' },
];

function App() {
  // Estado para saber qué lista está seleccionada (Detalle)
  const [selectedListId, setSelectedListId] = useState(1);
  // Estado para los datos de todas las listas
  const [allLists, setAllLists] = useState(INITIAL_DATA);

  // Obtener los ítems de la lista seleccionada actualmente
  const currentItems = allLists[selectedListId] || [];
  const currentCategory = CATEGORIES.find(c => c.id === selectedListId);

  // Función para marcar completado dentro de la lista específica
  const toggleItem = (itemId) => {
    const updatedList = currentItems.map(item => 
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    setAllLists({ ...allLists, [selectedListId]: updatedList });
  };

  const completedCount = currentItems.filter(i => i.completed).length;

  return (
    <MainLayout 
      categories={CATEGORIES} 
      selectedId={selectedListId} 
      onSelect={setSelectedListId}
    >
      <header>
        <h1>{currentCategory?.name}</h1>
      </header>

      <div style={{ marginTop: '2rem' }}>
        {currentItems.length > 0 ? (
          currentItems.map(item => (
            <ShoppingItem 
              key={item.id} 
              item={item} 
              onToggle={toggleItem} 
            />
          ))
        ) : (
          <p style={{ color: '#888', textAlign: 'center' }}>No items in this list yet.</p>
        )}
      </div>
    </MainLayout>
  );
}

export default App;