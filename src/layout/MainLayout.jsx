// En src/layout/MainLayout.jsx


import Sidebar from '../components/Sidebar';

import styles from './MainLayout.module.scss';

const MainLayout = ({ children, categories, onDeleteList }) => {
  return (
    <div className={styles.appContainer}>  
      <Sidebar categories={categories} onDeleteList={onDeleteList} />
      <main className={styles.mainContent}>
        {children}         
      </main>
    </div>
  );
};

export default MainLayout;