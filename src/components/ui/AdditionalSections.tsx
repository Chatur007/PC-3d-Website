import React from "react";
import styles from "./AdditionalSections.module.css";

export function CustomBuildsSection() {
  return (
    <section id="custom-builds" className={styles.section}>
      <h2 className={styles.heading}>Custom <span className={styles.purple}>PC Builds</span></h2>
      <div className={styles.grid}>
        {[1, 2, 3].map((i) => (
          <div key={i} className={`glass-panel ${styles.card}`}>
            <div className={styles.imagePlaceholder}>PC Build {i}</div>
            <h3>Pre-built Model {i}</h3>
            <p>Optimized for 4K Gaming</p>
            <button className="neon-button">View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className={styles.section}>
      <h2 className={styles.heading}>Why <span className={styles.cyan}>Choose Us</span></h2>
      <div className={styles.features}>
        <div className={`glass-panel ${styles.featureCard}`}>
          <h3>Expert Builders</h3>
          <p>Years of experience crafting the perfect systems.</p>
        </div>
        <div className={`glass-panel ${styles.featureCard}`}>
          <h3>Premium Components</h3>
          <p>We source only the highest quality parts.</p>
        </div>
        <div className={`glass-panel ${styles.featureCard}`}>
          <h3>Stress Tested</h3>
          <p>Every system is rigorously tested before shipping.</p>
        </div>
        <div className={`glass-panel ${styles.featureCard}`}>
          <h3>Warranty & Support</h3>
          <p>24/7 support and extended warranty coverage.</p>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <h2>Ready for the Ultimate Setup?</h2>
      <button className="neon-button purple" style={{ marginTop: "2rem", fontSize: "1.5rem", padding: "20px 50px" }}>
        Build Your PC Now
      </button>
    </section>
  );
}
