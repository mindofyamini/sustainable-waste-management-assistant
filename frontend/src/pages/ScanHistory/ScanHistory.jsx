import styles from './ScanHistory.module.css';

const ScanHistory = () => {
  const history = [
    { id: 1, date: '2026-07-08', item: 'Plastic Bottle', status: 'Recyclable' },
    { id: 2, date: '2026-07-07', item: 'Banana Peel', status: 'Compostable' },
    { id: 3, date: '2026-07-05', item: 'Broken Glass', status: 'Special Handling' },
    { id: 4, date: '2026-07-01', item: 'Cardboard Box', status: 'Recyclable' },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Scan History</h1>
      
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Item Scanned</th>
              <th>Classification</th>
            </tr>
          </thead>
          <tbody>
            {history.map(row => (
              <tr key={row.id}>
                <td>{row.date}</td>
                <td>{row.item}</td>
                <td>
                  <span className={`${styles.badge} ${styles[row.status.replace(/ /g, '')]}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScanHistory;
