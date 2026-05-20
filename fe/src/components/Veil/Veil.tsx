import React from "react";
import styles from "@components/Veil/Veil.module.css";

type VeilProps = {
  active: boolean;
  text?: string;
  children: React.ReactNode;
};

export function Veil({ active, text, children }: VeilProps) {
  return (
    <div className={styles.wrapper}>
      {children}

      <div className={active ? styles.overlay : styles.hidden}>{text}</div>
    </div>
  );
}
