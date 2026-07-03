import { brand, footer } from "../../data/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.top}>
        <span className={styles.eyebrow}>{footer.ctaEyebrow}</span>
        <h2 className={styles.heading}>{footer.ctaHeading}</h2>
        <a href="#top" className="pill-btn pill-btn--filled">
          {footer.ctaButton}
        </a>
      </div>

      <div className={styles.grid}>
        <div className={styles.col}>
          <span className={styles.brand}>{brand.name}</span>
          <p className={styles.tagline}>{brand.tagline}</p>
        </div>

        <div className={styles.col}>
          <span className={styles.colLabel}>Explore</span>
          <ul className={styles.linkList}>
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <span className={styles.colLabel}>Contact</span>
          <ul className={styles.linkList}>
            <li>{footer.address}</li>
            <li>
              <a href={`tel:${footer.phone}`}>{footer.phone}</a>
            </li>
            <li>
              <a href={`mailto:${footer.email}`}>{footer.email}</a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <span className={styles.colLabel}>Follow</span>
          <ul className={styles.linkList}>
            {footer.social.map((s) => (
              <li key={s}>
                <a href="#top">{s}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>{footer.copyright}</span>
      </div>
    </footer>
  );
}
