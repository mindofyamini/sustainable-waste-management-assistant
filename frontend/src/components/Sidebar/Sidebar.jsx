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
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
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
