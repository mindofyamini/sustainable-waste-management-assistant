const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'frontend', 'src');

const files = {
  // Global CSS
  'index.css': `
:root {
  --primary-color: #2e7d32; /* Deep Green */
  --primary-light: #60ad5e;
  --primary-dark: #005005;
  --secondary-color: #f1f8e9; /* Light Green */
  --accent-color: #ffb300;
  --text-primary: #1a1a1a;
  --text-secondary: #555555;
  --bg-main: #f9fbf9;
  --bg-card: #ffffff;
  --border-color: #e0e0e0;
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --transition: all 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: var(--bg-main);
  color: var(--text-primary);
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

h1, h2, h3, h4, h5, h6 {
  color: var(--primary-dark);
}
  `,

  // Main Entry
  'main.jsx': `
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
  `,

  // App & Layout
  'App.jsx': `
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Scanner from './pages/Scanner/Scanner';
import Dashboard from './pages/Dashboard/Dashboard';
import Analytics from './pages/Analytics/Analytics';
import CollectionCenters from './pages/CollectionCenters/CollectionCenters';
import ScanHistory from './pages/ScanHistory/ScanHistory';
import About from './pages/About/About';
import ErrorPage from './pages/ErrorPage/ErrorPage';
import styles from './App.module.css';

function App() {
  return (
    <Router>
      <div className={styles.appContainer}>
        <Navbar />
        <div className={styles.mainContent}>
          <Sidebar />
          <div className={styles.pageContent}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/scan" element={<Scanner />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/centers" element={<CollectionCenters />} />
              <Route path="/history" element={<ScanHistory />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </div>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
  `,
  'App.module.css': `
.appContainer {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.mainContent {
  display: flex;
  flex: 1;
  margin-top: 64px; /* Account for fixed navbar */
}

.pageContent {
  flex: 1;
  padding: 2rem;
  background-color: var(--bg-main);
  overflow-y: auto;
}

@media (max-width: 768px) {
  .pageContent {
    padding: 1rem;
  }
}
  `,

  // Components
  'components/Navbar/Navbar.jsx': `
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        <Leaf className={styles.logoIcon} size={28} />
        <Link to="/" className={styles.logoText}>EcoSmart</Link>
      </div>
      <div className={styles.navLinks}>
        <Link to="/scan" className={styles.navItem}>Scan Waste</Link>
        <Link to="/dashboard" className={styles.navItem}>Dashboard</Link>
      </div>
    </nav>
  );
};

export default Navbar;
  `,
  'components/Navbar/Navbar.module.css': `
.navbar {
  height: 64px;
  background-color: var(--primary-color);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: var(--shadow-md);
}

.logoContainer {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logoIcon {
  color: var(--accent-color);
}

.logoText {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.navLinks {
  display: flex;
  gap: 1.5rem;
}

.navItem {
  font-weight: 500;
  transition: var(--transition);
}

.navItem:hover {
  color: var(--accent-color);
}
  `,

  'components/Sidebar/Sidebar.jsx': `
import { NavLink } from 'react-router-dom';
import { Home, Scan, LayoutDashboard, BarChart2, MapPin, History, Info } from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const links = [
    { to: "/", icon: <Home size={20} />, label: "Home" },
    { to: "/scan", icon: <Scan size={20} />, label: "Scanner" },
    { to: "/dashboard", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { to: "/analytics", icon: <BarChart2 size={20} />, label: "Analytics" },
    { to: "/centers", icon: <MapPin size={20} />, label: "Centers" },
    { to: "/history", icon: <History size={20} />, label: "History" },
    { to: "/about", icon: <Info size={20} />, label: "About" },
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => \`\${styles.link} \${isActive ? styles.active : ''}\`}
          >
            {link.icon}
            <span className={styles.label}>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
  `,
  'components/Sidebar/Sidebar.module.css': `
.sidebar {
  width: 250px;
  background-color: var(--bg-card);
  border-right: 1px solid var(--border-color);
  padding: 2rem 0;
  height: calc(100vh - 64px);
  position: sticky;
  top: 64px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 2rem;
  color: var(--text-secondary);
  transition: var(--transition);
}

.link:hover {
  background-color: var(--secondary-color);
  color: var(--primary-color);
}

.active {
  background-color: var(--secondary-color);
  color: var(--primary-color);
  border-right: 4px solid var(--primary-color);
  font-weight: 600;
}

@media (max-width: 768px) {
  .sidebar {
    width: 60px;
  }
  .label {
    display: none;
  }
  .link {
    padding: 0.75rem 1rem;
    justify-content: center;
  }
}
  `,

  'components/Footer/Footer.jsx': `
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>&copy; {new Date().getFullYear()} EcoSmart AI. Sustainable Waste Management.</p>
    </footer>
  );
};

export default Footer;
  `,
  'components/Footer/Footer.module.css': `
.footer {
  background-color: var(--bg-card);
  border-top: 1px solid var(--border-color);
  text-align: center;
  padding: 1.5rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}
  `,

  'components/ScannerForm/ScannerForm.jsx': `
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
  `,
  'components/ScannerForm/ScannerForm.module.css': `
.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 500px;
  margin: 0 auto;
}

.uploadArea {
  border: 2px dashed var(--primary-light);
  border-radius: 12px;
  background-color: var(--secondary-color);
  padding: 3rem 2rem;
  text-align: center;
  transition: var(--transition);
}

.uploadArea:hover {
  border-color: var(--primary-color);
  background-color: #e8f5e9;
}

.fileInput {
  display: none;
}

.uploadLabel {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.icon {
  color: var(--primary-color);
}

.text {
  color: var(--primary-dark);
  font-weight: 500;
}

.submitBtn {
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.submitBtn:hover:not(:disabled) {
  background-color: var(--primary-dark);
}

.submitBtn:disabled {
  background-color: var(--border-color);
  cursor: not-allowed;
}
  `,

  'components/ResultCard/ResultCard.jsx': `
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
  `,
  'components/ResultCard/ResultCard.module.css': `
.card {
  background-color: var(--bg-card);
  border-radius: 12px;
  box-shadow: var(--shadow-md);
  padding: 2rem;
  max-width: 600px;
  margin: 2rem auto;
  border-top: 6px solid var(--primary-color);
}

.header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.iconSuccess {
  color: var(--primary-color);
}

.iconWarning {
  color: var(--accent-color);
}

.title {
  margin: 0;
  font-size: 1.5rem;
}

.body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  color: var(--text-secondary);
}

.category strong, .instructions strong, .impact strong {
  color: var(--text-primary);
}

.impact {
  background-color: var(--secondary-color);
  padding: 1rem;
  border-radius: 8px;
  margin-top: 0.5rem;
}
  `,

  'components/Charts/Charts.jsx': `
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import styles from './Charts.module.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Charts = () => {
  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Recyclables (kg)',
        data: [12, 19, 15, 22, 14, 28, 24],
        backgroundColor: '#2e7d32',
      },
      {
        label: 'Organic (kg)',
        data: [8, 12, 10, 15, 9, 20, 18],
        backgroundColor: '#60ad5e',
      },
    ],
  };

  const doughnutData = {
    labels: ['Plastic', 'Paper', 'Glass', 'Metal', 'Organic'],
    datasets: [
      {
        data: [35, 25, 15, 10, 15],
        backgroundColor: [
          '#1565c0',
          '#ff8f00',
          '#00838f',
          '#6a1b9a',
          '#2e7d32'
        ],
      },
    ],
  };

  return (
    <div className={styles.chartsContainer}>
      <div className={styles.chartWrapper}>
        <h3>Weekly Collection Trends</h3>
        <Bar data={barData} options={{ responsive: true }} />
      </div>
      <div className={styles.chartWrapper}>
        <h3>Waste Composition</h3>
        <div className={styles.doughnutWrapper}>
          <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
  `,
  'components/Charts/Charts.module.css': `
.chartsContainer {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
}

.chartWrapper {
  background-color: var(--bg-card);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
}

.chartWrapper h3 {
  margin-bottom: 1rem;
  font-size: 1.2rem;
  color: var(--text-primary);
}

.doughnutWrapper {
  height: 300px;
  position: relative;
}

@media (max-width: 1024px) {
  .chartsContainer {
    grid-template-columns: 1fr;
  }
}
  `,

  'components/Map/MapComponent.jsx': `
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import styles from './MapComponent.module.css';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapComponent = () => {
  const centers = [
    { id: 1, lat: 40.7128, lng: -74.0060, name: "Downtown Recycling Center", type: "All Recyclables" },
    { id: 2, lat: 40.7282, lng: -73.9942, name: "E-Waste Dropoff NY", type: "Electronics" },
    { id: 3, lat: 40.7112, lng: -73.9599, name: "Green Organic Composting", type: "Organic" },
  ];

  return (
    <div className={styles.mapContainer}>
      <MapContainer center={[40.7128, -74.0060]} zoom={12} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {centers.map(center => (
          <Marker key={center.id} position={[center.lat, center.lng]}>
            <Popup>
              <div className={styles.popup}>
                <strong>{center.name}</strong>
                <p>Type: {center.type}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
  `,
  'components/Map/MapComponent.module.css': `
.mapContainer {
  height: 500px;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
}

.map {
  height: 100%;
  width: 100%;
}

.popup strong {
  color: var(--primary-dark);
  font-size: 1.1rem;
}

.popup p {
  margin: 5px 0 0;
  color: var(--text-secondary);
}
  `,

  'components/Spinner/Spinner.jsx': `
import styles from './Spinner.module.css';

const Spinner = () => {
  return (
    <div className={styles.spinnerContainer}>
      <div className={styles.spinner}></div>
      <p>Analyzing...</p>
    </div>
  );
};

export default Spinner;
  `,
  'components/Spinner/Spinner.module.css': `
.spinnerContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid var(--secondary-color);
  border-top: 4px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.spinnerContainer p {
  color: var(--primary-dark);
  font-weight: 500;
}
  `,

  // Pages
  'pages/Home/Home.jsx': `
import { Link } from 'react-router-dom';
import { ArrowRight, Recycle, Leaf, TrendingDown } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Welcome to EcoSmart</h1>
        <p className={styles.subtitle}>
          Your Generative AI assistant for sustainable waste management, recycling classification, and environmental impact tracking.
        </p>
        <Link to="/scan" className={styles.cta}>
          Start Scanning <ArrowRight size={20} />
        </Link>
      </header>

      <section className={styles.features}>
        <div className={styles.featureCard}>
          <Recycle className={styles.icon} size={40} />
          <h3>AI Waste Classification</h3>
          <p>Instantly know if an item is recyclable, compostable, or landfill.</p>
        </div>
        <div className={styles.featureCard}>
          <Leaf className={styles.icon} size={40} />
          <h3>Sustainability Impact</h3>
          <p>Track your carbon footprint reduction and ecological contribution.</p>
        </div>
        <div className={styles.featureCard}>
          <TrendingDown className={styles.icon} size={40} />
          <h3>Data Analytics</h3>
          <p>Visualize waste generation trends and optimize your recycling habits.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
  `,
  'pages/Home/Home.module.css': `
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 4rem 1rem;
  background: linear-gradient(135deg, var(--secondary-color) 0%, #e8f5e9 100%);
  border-radius: 16px;
  margin-bottom: 3rem;
  box-shadow: var(--shadow-sm);
}

.title {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto 2rem;
}

.cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--primary-color);
  color: white;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: var(--transition);
}

.cta:hover {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.featureCard {
  background-color: var(--bg-card);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  text-align: center;
  border: 1px solid var(--border-color);
  transition: var(--transition);
}

.featureCard:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
  border-color: var(--primary-light);
}

.icon {
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.featureCard h3 {
  margin-bottom: 0.5rem;
}

.featureCard p {
  color: var(--text-secondary);
}
  `,

  'pages/Scanner/Scanner.jsx': `
import { useState } from 'react';
import ScannerForm from '../../components/ScannerForm/ScannerForm';
import ResultCard from '../../components/ResultCard/ResultCard';
import Spinner from '../../components/Spinner/Spinner';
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
    }, 2000);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>AI Waste Scanner</h1>
      <p className={styles.description}>
        Upload an image of your waste item, and our AI will classify it and provide proper disposal instructions.
      </p>
      
      {!loading && !result && <ScannerForm onScan={handleScan} />}
      
      {loading && <Spinner />}
      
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
  `,
  'pages/Scanner/Scanner.module.css': `
.container {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.title {
  margin-bottom: 1rem;
}

.description {
  color: var(--text-secondary);
  margin-bottom: 3rem;
}

.resultContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.resetBtn {
  background-color: transparent;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1rem;
  transition: var(--transition);
}

.resetBtn:hover {
  background-color: var(--secondary-color);
}
  `,

  'pages/Dashboard/Dashboard.jsx': `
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
  `,
  'pages/Dashboard/Dashboard.module.css': `
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  margin-bottom: 2rem;
}

.statsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.statCard {
  background-color: var(--bg-card);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  border: 1px solid var(--border-color);
}

.statIcon {
  background-color: var(--secondary-color);
  color: var(--primary-color);
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.statCard h3 {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 0.25rem;
}

.statValue {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}
  `,

  'pages/Analytics/Analytics.jsx': `
import Charts from '../../components/Charts/Charts';
import styles from './Analytics.module.css';

const Analytics = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Detailed Analytics</h1>
      <p className={styles.subtitle}>In-depth view of your environmental impact and waste generation patterns over time.</p>
      
      <div className={styles.reportSection}>
        <h2>Monthly Summary Report</h2>
        <Charts />
      </div>
    </div>
  );
};

export default Analytics;
  `,
  'pages/Analytics/Analytics.module.css': `
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  margin-bottom: 0.5rem;
}

.subtitle {
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.reportSection {
  background-color: var(--bg-card);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}

.reportSection h2 {
  margin-bottom: 1.5rem;
  border-bottom: 2px solid var(--secondary-color);
  padding-bottom: 0.5rem;
}
  `,

  'pages/CollectionCenters/CollectionCenters.jsx': `
import MapComponent from '../../components/Map/MapComponent';
import styles from './CollectionCenters.module.css';

const CollectionCenters = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Local Collection Centers</h1>
      <p className={styles.subtitle}>Find the nearest recycling facilities, e-waste drop-offs, and composting sites.</p>
      
      <div className={styles.mapWrapper}>
        <MapComponent />
      </div>
    </div>
  );
};

export default CollectionCenters;
  `,
  'pages/CollectionCenters/CollectionCenters.module.css': `
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  margin-bottom: 0.5rem;
}

.subtitle {
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.mapWrapper {
  background-color: white;
  padding: 1rem;
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
}
  `,

  'pages/ScanHistory/ScanHistory.jsx': `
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
                  <span className={\`\${styles.badge} \${styles[row.status.replace(/ /g, '')]}\`}>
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
  `,
  'pages/ScanHistory/ScanHistory.module.css': `
.container {
  max-width: 1000px;
  margin: 0 auto;
}

.title {
  margin-bottom: 2rem;
}

.tableContainer {
  background-color: var(--bg-card);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  border: 1px solid var(--border-color);
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th, .table td {
  padding: 1rem 1.5rem;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.table th {
  background-color: var(--secondary-color);
  color: var(--primary-dark);
  font-weight: 600;
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}

.Recyclable {
  background-color: #e8f5e9;
  color: #2e7d32;
}

.Compostable {
  background-color: #fff8e1;
  color: #f57f17;
}

.SpecialHandling {
  background-color: #ffebee;
  color: #c62828;
}
  `,

  'pages/About/About.jsx': `
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>About EcoSmart</h1>
      <div className={styles.content}>
        <p>
          EcoSmart is a cutting-edge Generative AI platform designed to revolutionize how individuals and organizations manage waste.
        </p>
        <p>
          By leveraging the power of advanced large language models (LLMs) and computer vision, we provide instantaneous, highly accurate sorting instructions for any waste item.
        </p>
        <h2>Our Mission</h2>
        <p>
          To eliminate recycling confusion and divert useful materials away from landfills, accelerating the transition towards a circular economy.
        </p>
      </div>
    </div>
  );
};

export default About;
  `,
  'pages/About/About.module.css': `
.container {
  max-width: 800px;
  margin: 0 auto;
}

.title {
  margin-bottom: 2rem;
}

.content {
  background-color: var(--bg-card);
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
  font-size: 1.1rem;
}

.content h2 {
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: var(--primary-color);
}

.content p {
  margin-bottom: 1rem;
  color: var(--text-secondary);
}
  `,

  'pages/ErrorPage/ErrorPage.jsx': `
import { Link } from 'react-router-dom';
import styles from './ErrorPage.module.css';

const ErrorPage = () => {
  return (
    <div className={styles.container}>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className={styles.homeBtn}>Return to Home</Link>
    </div>
  );
};

export default ErrorPage;
  `,
  'pages/ErrorPage/ErrorPage.module.css': `
.container {
  text-align: center;
  padding: 5rem 1rem;
}

.container h1 {
  font-size: 6rem;
  color: var(--primary-color);
  margin-bottom: 0;
}

.container h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.container p {
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.homeBtn {
  background-color: var(--primary-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  transition: var(--transition);
}

.homeBtn:hover {
  background-color: var(--primary-dark);
}
  `
};

const ensureDirectoryExists = (filePath) => {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExists(dirname);
  fs.mkdirSync(dirname);
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(baseDir, filepath);
  ensureDirectoryExists(fullPath);
  fs.writeFileSync(fullPath, content.trim() + '\n');
  console.log('Created ' + filepath);
});
