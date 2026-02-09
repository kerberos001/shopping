// src/components/Sidebar.jsx
import { useState } from 'react';
import styles from './Sidebar.module.scss';
import { useFlowStore } from '../stores/Flow.store';
import { CATEGORIES, isDesktop, ITEMS } from '../constans/constans';

const Sidebar = ({ categories, onDeleteList }) => {
  const { showLists, selectedListId, setShowLists, setSelectedListId, setShowNewItems, setSelectedOption } = useFlowStore();

  const handleSelect = (id) => {
    setSelectedListId(id);
    console.log("Selected List ID:", isDesktop(), window.innerWidth >= 768);
    if ( !isDesktop() ) {
      setShowLists(false); // Cierra el menú al seleccionar en móvil
    }
    
  };

  const toggleShowItemsHandler = () => {
    setShowNewItems(true);
    setSelectedOption(ITEMS); // Establece que queremos mostrar el formulario para agregar items
  };

  const toggleShowListHandler = () => {
    setShowNewItems(true);
    setSelectedOption(CATEGORIES); // Establece que queremos mostrar el formulario para agregar items
  };

  const handleDelete = (e, id) => {
    e.stopPropagation(); // Evita que se dispare el handleSelect del padre
    onDeleteList(id);
    
  };

  return (
    <div className={styles.sidebarContainer} >
      {/* 1. EL MENÚ DESPLEGABLE (Móvil) / FIJO (Desktop) */}
      <nav className={`${styles.navList} ${showLists ? styles.activeMobile : ''}`}>
        <h2 className={styles.desktopTitle}>My Shopping Lists</h2>
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className={`${styles.navItem} ${selectedListId === cat.id ? styles.selected : ''}`}
            onClick={() => handleSelect(cat.id)}
          >
            <div className={styles.itemInfo}>
              <span className={styles.icon}>📂</span>
              <span className={styles.name}>{cat.name}</span>
            </div>
            
            {/* Botón de eliminar */}
            <button 
              className={styles.deleteListBtn} 
              onClick={(e) => handleDelete(e, cat.id)}
            >
              🗑️
            </button>
          </div>
        ))}
        <button className={styles.newListBtn} onClick={toggleShowListHandler}>+ New List</button>
      </nav>

      {/* 2. LA BARRA INFERIOR (Solo visible en Móvil) */}
      <div className={styles.bottomNav}>
        <button 
          className={`${styles.navBtn} ${showLists ? styles.btnActive : ''}`} 
          onClick={() => setShowLists(!showLists)}
        >
          <span className={styles.btnIcon}>📋</span>
          <span>Lists</span>
        </button>
        {
          selectedListId > 0 && (
            <button className={styles.navBtn} onClick={toggleShowItemsHandler}>
              <span className={styles.btnIcon}>🛒</span>
              <span>Add Items</span>
            </button>
          )
        }
  


      </div>
    </div>
  );
};

export default Sidebar;