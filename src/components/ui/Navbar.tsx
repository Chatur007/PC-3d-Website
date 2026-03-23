import React from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <span className={styles.highlight}>Nexus</span>PC
      </div>
      <div className={styles.links}>
        <a href="#components">Components</a>
        <a href="#custom-builds">Custom Builds</a>
        <a href="#why-us">Why Us</a>
        <button className="neon-button" style={{ padding: "8px 20px", fontSize: "0.9rem" }}>
          Build Now
        </button>
      </div>
    </nav>
  );
}
