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
