import { useState } from 'react';
import styles from './AddItemForm.module.scss';
import { useFlowStore } from '../stores/Flow.store';
import { ITEMS } from '../constans/constans';

const AddItemForm = ({ onAdd, titleModal  }) => {
  const [name, setName] = useState('');
  const [qty, setQty] = useState(0);
  const { setShowNewItems, selectedOption } = useFlowStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    onAdd(name, qty); // Envía los datos al "Maestro" en App.jsx
    setName(''); // Limpia los campos
    setQty(0);
  };

  const onClose = (e) => {
    e.preventDefault();
    setShowNewItems(false); // Cierra el formulario
  }


  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      {/* stopPropagation evita que el modal se cierre al hacer clic dentro del cuadro blanco */}
      <div className={styles.formCard} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.title}>{titleModal}</h3>
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <input 
              type="text" 
              placeholder="Enter item name..." 
              className={styles.inputName}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            { selectedOption === ITEMS && (
                <input 
                type="number" 
                placeholder="Qty" 
                className={styles.inputQty}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                />
            )}
            
            <button type="submit" className={styles.btnAdd}>Add Item</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemForm;