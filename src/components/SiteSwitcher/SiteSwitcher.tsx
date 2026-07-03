import type { ChangeEvent } from "react";
import { siteOptions, siteType } from "../../data/content";
import styles from "./SiteSwitcher.module.css";

export default function SiteSwitcher() {
  return <></>
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const url = new URL(window.location.href);
    url.searchParams.set("site", event.target.value);
    window.location.href = url.toString();
  };

  return (
    <div className={styles.switcher}>
      <span className={styles.label}>Preview as</span>
      <select className={styles.select} value={siteType} onChange={handleChange}>
        {siteOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
