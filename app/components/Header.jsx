import { Link, NavLink } from "react-router";
import styles from "./Header.module.css";

/**
 * Hlavička webu s logem a navigací.
 * Aktivní stránka je v menu zvýrazněná.
 * @returns {JSX.Element}
 */
export default function Header() {
  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <header className={styles.header}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <Link to="/" className={styles.logo}>
  <span className={styles.icon}>W</span>
  <span>
    web log <span className={styles.accent}>klada</span>
  </span>
</Link>
        <nav className="flex gap-1">
          <NavLink to="/" end className={linkClass}>Články</NavLink>
          <NavLink to="/o-blogu" className={linkClass}>O blogu</NavLink>
        </nav>
      </div>
    </header>
  );
}