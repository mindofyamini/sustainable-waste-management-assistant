import { useState } from 'react';
import ScannerForm from '../../components/ScannerForm/ScannerForm';
import ResultCard from '../../components/ResultCard/ResultCard';
import Skeleton from '../../components/Skeleton/Skeleton';
import styles from './Scanner.module.css';

const Scanner = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleScan = (file) => {
    setLoading(true);
    setResult(null);
    
    // Mock API call simulation
    setTimeout(() => {
      setResult({
        itemName: "Plastic Water Bottle",
        category: "Recyclable",
        instructions: "Empty all liquids. Remove the cap if required by local facilities, otherwise leave it on. Place in the mixed recycling bin.",
        impact: "Recycling 1 ton of plastic saves 5,774 kWh of energy and 16.3 barrels of oil."
      });
      setLoading(false);
    }, 2500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>AI Waste Scanner</h1>
        <p className={styles.description}>
          Upload an image of your waste item, and our AI will classify it and provide proper disposal instructions.
        </p>
      </div>
      
      {!loading && !result && <ScannerForm onScan={handleScan} />}
      
      {loading && <Skeleton />}
      
      {result && (
        <div className={styles.resultContainer}>
          <ResultCard result={result} />
          <button className={styles.resetBtn} onClick={() => setResult(null)}>
            Scan Another Item
          </button>
        </div>
      )}
    </div>
  );
};

export default Scanner;
