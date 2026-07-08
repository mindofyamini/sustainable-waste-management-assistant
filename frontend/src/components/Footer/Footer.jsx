import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>&copy; {new Date().getFullYear()} EcoSmart AI. Sustainable Waste Management.</p>
    </footer>
  );
};

export default Footer;
