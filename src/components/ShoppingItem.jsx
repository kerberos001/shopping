// src/components/ShoppingItem.jsx
import styles from './ShoppingItem.module.scss';

const ShoppingItem = ({ item, onToggle, onDelete }) => {

console.log('Rendering ShoppingItem:', item); // Debug: Ver qué datos llegan al componente

  return (
    <div className={`${styles.itemCard} ${item.isBought ? styles.checked : ''}`}>
      <div className={styles.checkboxContainer}>
        <input 
          type="checkbox" 
          checked={item.isBought} 
          onChange={() => onToggle(item.id)} 
        />
      </div>
      
      <div className={styles.content}>
        <span className={styles.itemName}>
          {item.name} {item.quantity && <small>({item.quantity})</small>}
        </span>
      </div>

      <button className={styles.deleteBtn} onClick={() => onDelete(item.id)}>
        🗑️
      </button>
    </div>
  );
};

export default ShoppingItem;