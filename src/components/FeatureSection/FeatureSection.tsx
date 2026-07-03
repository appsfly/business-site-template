import { motion } from "framer-motion";
import type { FeatureContent } from "../../data/content";
import { brand } from "../../data/content";
import styles from "./FeatureSection.module.css";

interface Props {
  feature: FeatureContent;
  reversed?: boolean;
}

export default function FeatureSection({ feature, reversed }: Props) {
  return (
    <section
      id={feature.id}
      className={`${styles.section} ${reversed ? styles.reversed : ""}`}
    >
      <div className={styles.meta}>
        <span className={styles.metaItem}>{brand.established}</span>
        <span className={styles.metaItem}>{feature.eyebrow}</span>
        <span className={styles.metaItemRight}>
          <span>{feature.index}</span>
          <span className={styles.credit}>{feature.credit}</span>
        </span>
      </div>

      <div className={styles.gallery}>
        <motion.img
          src={feature.sideImageLeft}
          alt=""
          className={styles.sideImage}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />

        <motion.div
          className={styles.centerWrap}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img src={feature.centerImage} alt="" className={styles.centerImage} />
          <div className={styles.scrim} />
          <h2 className={styles.heading}>
            {feature.headingLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </motion.div>

        <motion.img
          src={feature.sideImageRight}
          alt=""
          className={styles.sideImage}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        />
      </div>

      <div className={styles.footRow}>
        <p className={styles.description}>{feature.description}</p>
        <a href={feature.ctaHref} className="pill-btn pill-btn--filled">
          {feature.ctaLabel}
        </a>
      </div>
    </section>
  );
}
