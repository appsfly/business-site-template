import { useEffect, useState } from "react";
import { brand, nav } from "../../data/content";
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          <span className={styles.menuIcon}>
            <span />
            <span />
          </span>
          {nav.menu}
        </button>

        <a href="#top" className={styles.brand}>
          {brand.name}
        </a>

        <div className={styles.right}>
          <a href={nav.secondaryHref} className={styles.locations}>
            {nav.secondaryLabel}
          </a>
          <a href={nav.ctaHref} className={`pill-btn pill-btn--filled ${styles.bookBtn}`}>
            {nav.cta}
          </a>
        </div>
      </div>

      {menuOpen && (
        <nav className={styles.dropdown}>
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
