import Charts from '../../components/Charts/Charts';
import styles from './Dashboard.module.css';
import { Target, Zap, Trash2 } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Your Sustainability Dashboard</h1>
      
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}><Trash2 size={24}/></div>
          <div>
            <h3>Items Scanned</h3>
            <p className={styles.statValue}>142</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{backgroundColor: '#e3f2fd', color: '#1565c0'}}><Target size={24}/></div>
          <div>
            <h3>Recycling Accuracy</h3>
            <p className={styles.statValue}>94%</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{backgroundColor: '#fff8e1', color: '#f57f17'}}><Zap size={24}/></div>
          <div>
            <h3>Energy Saved (kWh)</h3>
            <p className={styles.statValue}>320</p>
          </div>
        </div>
      </div>

      <Charts />
    </div>
  );
};

export default Dashboard;
