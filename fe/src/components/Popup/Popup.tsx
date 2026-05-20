import { useEffect } from "react";
import styles from "@components/Popup/Popup.module.css";

type PopupProps = {
  isOpen: boolean;
  message: string;
  buttonText: string;
  onClose: () => void;
};

export function Popup({ isOpen, message, buttonText, onClose }: PopupProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handler);

    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.message}>{message}</div>

        <button className={styles.button} onClick={onClose}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}
