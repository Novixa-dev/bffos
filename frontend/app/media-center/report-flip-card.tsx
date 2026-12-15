"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "../icons";
import styles from "./media-center.module.css";

export function ReportFlipCard({ label, children }: { label: string; children: ReactNode }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article
      className={styles.reportCard}
      data-hover-card
      data-flipped={flipped}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setFlipped(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setFlipped(false);
      }}
    >
      <button
        className={styles.reportFlipButton}
        type="button"
        aria-label={label}
        aria-pressed={flipped}
        onClick={() => setFlipped((current) => !current)}
      >
        <Icon name="flip" />
      </button>
      <div className={styles.reportInner}>
        <div className={`${styles.card} ${styles.reportFace}`} inert={flipped} aria-hidden={flipped}>
          {children}
        </div>
        <div className={`${styles.card} ${styles.reportFace} ${styles.reportBack}`} inert={!flipped} aria-hidden={!flipped}>
          {children}
        </div>
      </div>
    </article>
  );
}
