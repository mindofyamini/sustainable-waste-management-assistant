import { CheckCircle, AlertTriangle } from 'lucide-react';
import styles from './ResultCard.module.css';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const isRecyclable = result.category === 'Recyclable';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {isRecyclable ? (
          <CheckCircle className={styles.iconSuccess} size={32} />
        ) : (
          <AlertTriangle className={styles.iconWarning} size={32} />
        )}
        <h2 className={styles.title}>{result.itemName}</h2>
      </div>
      <div className={styles.body}>
        <p className={styles.category}><strong>Category:</strong> {result.category}</p>
        <p className={styles.instructions}><strong>Disposal Instructions:</strong> {result.instructions}</p>
        <div className={styles.impact}>
          <strong>Environmental Impact:</strong>
          <p>{result.impact}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
