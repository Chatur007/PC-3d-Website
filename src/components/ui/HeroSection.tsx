import React from "react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.heroContainer}>
      <div className={styles.content}>
        <h1 className={styles.headline}>
          Build Your <span className={styles.highlight}>Ultimate</span><br />
          Gaming PC
        </h1>
        <p className={styles.subtext}>
          Custom high-performance gaming systems built for power, speed, and perfection.
        </p>
        <button className="neon-button purple" style={{ marginTop: "2rem" }}>
          Build Your PC
        </button>
      </div>
    </section>
  );
}
