import { Activity, Recycle, AlertTriangle, Percent } from 'lucide-react';
import { WastePieChart, WeeklyBarChart, TrendLineChart } from '../../components/Charts/Charts';
import styles from './Analytics.module.css';

const Analytics = () => {
  const stats = [
    { label: 'Total Scans', value: '2,451', icon: <Activity size={24} />, color: '#1565c0', bg: '#e3f2fd' },
    { label: 'Recyclable Items', value: '1,830', icon: <Recycle size={24} />, color: '#2e7d32', bg: '#e8f5e9' },
    { label: 'Hazardous Items', value: '42', icon: <AlertTriangle size={24} />, color: '#c62828', bg: '#ffebee' },
    { label: 'Recycling Rate', value: '74.6%', icon: <Percent size={24} />, color: '#f57f17', bg: '#fff8e1' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Analytics Dashboard</h1>
        <p className={styles.subtitle}>Track your environmental impact and classification accuracy in real-time.</p>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statIcon} style={{ color: stat.color, backgroundColor: stat.bg }}>
              {stat.icon}
            </div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>{stat.label}</p>
              <h3 className={styles.statValue}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard} style={{ gridColumn: '1 / -1' }}>
          <h3 className={styles.chartTitle}>Recycling Rate Trend (Monthly)</h3>
          <div className={styles.chartContainer}>
            <TrendLineChart />
          </div>
        </div>
        
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Weekly Scan Volume</h3>
          <div className={styles.chartContainer}>
            <WeeklyBarChart />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Overall Waste Composition</h3>
          <div className={styles.chartContainer}>
            <WastePieChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
