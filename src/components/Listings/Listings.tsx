import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brand, listings, listingsIntro, listingsSection } from "../../data/content";
import styles from "./Listings.module.css";

export default function Listings() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const item = listings[index];

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((current) => (current + dir + listings.length) % listings.length);
  };

  return (
    <section id={listingsSection.id} className={styles.section}>
      <div className={styles.meta}>
        <span className={styles.metaItem}>{brand.established}</span>
        <div className={styles.metaCenter}>
          <span className={styles.metaLabel}>{listingsIntro.eyebrow}</span>
          <p className={styles.metaDescription}>{listingsIntro.description}</p>
        </div>
        <span className={styles.metaItemRight}>
          <span>{listingsSection.navLabel}</span>
          <span className={styles.credit}>{listingsSection.creditLine}</span>
        </span>
      </div>

      <div className={styles.stage}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={item.id}
            className={styles.slide}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className={styles.imageCol}>
              <img src={item.image} alt={item.headingLines.join(" ")} />
            </div>

            <div className={styles.infoCol}>
              <button
                type="button"
                className={styles.nextBadge}
                onClick={() => go(1)}
                aria-label="Next"
              >
                Next
              </button>

              <h2 className={styles.heading}>
                {item.headingLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>

              <p className={styles.subheading}>{item.subheading}</p>

              <div className={styles.priceRow}>
                <span className={styles.price}>{item.price}</span>
                <ul className={styles.amenities}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous"
          className={styles.arrow}
        >
          ←
        </button>
        <span className={styles.counter}>
          {String(index + 1).padStart(2, "0")} / {String(listings.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next"
          className={styles.arrow}
        >
          →
        </button>
      </div>
    </section>
  );
}
