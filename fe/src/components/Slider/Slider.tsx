import { useEffect, type ReactNode } from "react";
import style from "@components/Slider/Slider.module.css";

type SliderProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
};

export function Slider({ children, isOpen, onClose }: SliderProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handler);

    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className={`${style.selectedPlaneView} ${isOpen ? style.open : ""}`}>
      {children}

      <button className={style.closeButton} onClick={onClose}>
        &times;
      </button>
    </div>
  );
}
