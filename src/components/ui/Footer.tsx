import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <h3><span className={styles.highlight}>Nexus</span>PC</h3>
          <p className={styles.text}>Building the ultimate gaming experiences, one custom PC at a time.</p>
        </div>
        <div>
          <h4>Store Location</h4>
          <p className={styles.text}>123 Gaming Avenue, Cyber City, CC 90210</p>
        </div>
        <div>
          <h4>Contact & Social</h4>
          <p className={styles.text}>support@nexuspc.com</p>
          <div className={styles.socials}>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div className={styles.links}>
            <a href="#components">Components</a>
            <a href="#custom-builds">Custom Builds</a>
            <a href="#why-us">Why Us</a>
            <a href="#">Support</a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} NexusPC Builder. All rights reserved.
      </div>
    </footer>
  );
}
