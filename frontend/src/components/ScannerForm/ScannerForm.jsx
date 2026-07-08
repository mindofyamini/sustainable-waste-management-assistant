import { useState } from 'react';
import { UploadCloud } from 'lucide-react';
import styles from './ScannerForm.module.css';

const ScannerForm = ({ onScan }) => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      onScan(file);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.uploadArea}>
        <input 
          type="file" 
          id="waste-image" 
          accept="image/*" 
          className={styles.fileInput} 
          onChange={handleFileChange}
        />
        <label htmlFor="waste-image" className={styles.uploadLabel}>
          <UploadCloud size={48} className={styles.icon} />
          <span className={styles.text}>
            {file ? file.name : "Drag & drop an image or click to browse"}
          </span>
        </label>
      </div>
      <button type="submit" className={styles.submitBtn} disabled={!file}>
        Analyze Waste
      </button>
    </form>
  );
};

export default ScannerForm;
