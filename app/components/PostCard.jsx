import { Link } from "react-router";
import styles from "./PostCard.module.css";

/**
 * Karta jednoho článku v seznamu (oranžová nebo tmavá).
 * @param {Object} props
 * @param {number} props.id - id článku
 * @param {string} props.title - nadpis článku
 * @param {string} props.bike - o jaké motorce článek je
 * @param {boolean} [props.dark] - true = tmavá varianta karty
 * @returns {JSX.Element}
 */
export default function PostCard({ id, title, bike, dark }) {
  return (
    <article className={`${styles.card} ${dark ? styles.dark : styles.orange}`}>
      <span className={styles.badge}>{bike}</span>
      <h3 className={styles.title}>{title}</h3>
      <Link to={`/clanek/${id}`} className={styles.more}>
        <span>Číst článek</span>
        <span>→</span>
      </Link>
    </article>
  );
}