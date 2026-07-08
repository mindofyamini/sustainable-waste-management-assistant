import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement,
  Filler
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import styles from './Charts.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement,
  Filler
);

export const WastePieChart = () => {
  const data = {
    labels: ['Recyclable', 'Organic', 'Landfill', 'Hazardous'],
    datasets: [{
      data: [65, 20, 10, 5],
      backgroundColor: ['#2e7d32', '#60ad5e', '#ffb300', '#c62828'],
      borderWidth: 1,
      borderColor: '#ffffff',
    }]
  };
  return <Pie data={data} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />;
};

export const WeeklyBarChart = () => {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      { 
        label: 'Scans', 
        data: [12, 19, 15, 22, 30, 25, 18], 
        backgroundColor: '#2e7d32',
        borderRadius: 4
      }
    ]
  };
  return <Bar data={data} options={{ responsive: true, maintainAspectRatio: false }} />;
};

export const TrendLineChart = () => {
  const data = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
    datasets: [{
      label: 'Recycling Rate (%)',
      data: [68, 70, 75, 74, 82],
      borderColor: '#ffb300',
      backgroundColor: 'rgba(255, 179, 0, 0.2)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#ffb300'
    }]
  };
  return <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} />;
};

// Default export to maintain compatibility with existing Dashboard
const Charts = () => {
  return (
    <div className={styles.chartsContainer}>
      <div className={styles.chartWrapper}>
        <h3>Weekly Collection Trends</h3>
        <div className={styles.chartBox}><WeeklyBarChart /></div>
      </div>
      <div className={styles.chartWrapper}>
        <h3>Waste Composition</h3>
        <div className={styles.chartBox}><WastePieChart /></div>
      </div>
    </div>
  );
};

export default Charts;
