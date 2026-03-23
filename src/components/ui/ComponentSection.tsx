import React from "react";
import styles from "./ComponentSection.module.css";
import Link from "next/link";

interface Props {
  id: string;
  title: string;
  description: string;
  align: "left" | "right";
  buttonLink: string;
}

export default function ComponentSection({ id, title, description, align, buttonLink }: Props) {
  return (
    <section id={id} className={styles.section}>
      <div className={`${styles.contentContainer} ${align === "right" ? styles.alignRight : styles.alignLeft}`}>
        <div className={`glass-panel ${styles.infoCard}`}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <Link href={buttonLink}>
            <button className="neon-button">View {title}s</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
