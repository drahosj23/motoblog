import styles from "./Footer.module.css";

/**
 * Patička webu s copyrightem.
 * @returns {JSX.Element}
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row sm:justify-between gap-2">
        <p>© 2026 web log klada · Blog o motorkách</p>
      </div>
    </footer>
  );
}