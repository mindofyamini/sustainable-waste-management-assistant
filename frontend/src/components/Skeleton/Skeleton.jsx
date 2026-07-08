import styles from './Skeleton.module.css';

const Skeleton = () => {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.header}>
        <div className={`${styles.circle} skeleton`}></div>
        <div className={`${styles.line} skeleton`} style={{ width: '60%', height: '24px' }}></div>
      </div>
      <div className={styles.body}>
        <div className={`${styles.line} skeleton`} style={{ width: '40%' }}></div>
        <div className={`${styles.line} skeleton`} style={{ width: '90%' }}></div>
        <div className={`${styles.line} skeleton`} style={{ width: '80%' }}></div>
        <div className={styles.box}>
          <div className={`${styles.line} skeleton`} style={{ width: '30%' }}></div>
          <div className={`${styles.line} skeleton`} style={{ width: '100%', height: '40px', marginTop: '10px' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
