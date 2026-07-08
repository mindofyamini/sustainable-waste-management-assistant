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
