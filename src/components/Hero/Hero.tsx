import { Fragment } from "react";
import { motion } from "framer-motion";
import { brand, hero, search } from "../../data/content";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.imageWrap}>
        <img src={hero.image} alt={`${brand.name} hero`} className={styles.image} />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {hero.title}
        </motion.h1>

        <motion.form
          className={styles.search}
          onSubmit={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          {search.fields.map((field, i) => (
            <Fragment key={field.label}>
              {i > 0 && <span className={styles.divider} />}
              <label className={styles.field}>
                <span>{field.label}</span>
                <select defaultValue="">
                  <option value="" disabled>
                    {field.placeholder}
                  </option>
                  {field.options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            </Fragment>
          ))}

          <button type="submit" className={styles.cta}>
            {search.cta}
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path
                d="M9 1L13 5M13 5L9 9M13 5H1"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </motion.form>
      </div>

      <p className={styles.caption}>{hero.caption}</p>
    </section>
  );
}
