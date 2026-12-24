import { useEffect, useState } from "react";
import styles from "../styles/home.module.css";
import type { OtherProject } from "../types";

interface ProjectLightboxProps {
  project: OtherProject;
  onClose: () => void;
}

export default function ProjectLightbox({
  project,
  onClose,
}: ProjectLightboxProps) {
  const [index, setIndex] = useState(0);
  const { title, description, images } = project;
  const hasMultiple = images.length > 1;
  const current = images[index];

  const showPrev = () => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const showNext = () => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      } else if (hasMultiple && event.key === "ArrowRight") {
        setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasMultiple, images.length, onClose]);

  return (
    <div
      className={styles.lightboxBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      onClick={onClose}
    >
      <div
        className={styles.lightboxDialog}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.lightboxHeader}>
          <div>
            <h3 className={styles.lightboxTitle}>{title}</h3>
            <p className={styles.lightboxDesc}>{description}</p>
          </div>
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={onClose}
            aria-label="Close gallery"
          >
            &times;
          </button>
        </div>

        <div className={styles.lightboxStage}>
          {hasMultiple && (
            <button
              type="button"
              className={`${styles.lightboxNav} ${styles.lightboxNavPrev}`}
              onClick={showPrev}
              aria-label="Previous image"
            >
              &lsaquo;
            </button>
          )}
          <img
            src={current.src}
            alt={current.alt}
            className={styles.lightboxImage}
          />
          {hasMultiple && (
            <button
              type="button"
              className={`${styles.lightboxNav} ${styles.lightboxNavNext}`}
              onClick={showNext}
              aria-label="Next image"
            >
              &rsaquo;
            </button>
          )}
        </div>

        <div className={styles.lightboxFooter}>
          <span className={styles.lightboxCaption}>{current.alt}</span>
          {hasMultiple && (
            <span className={styles.lightboxCounter}>
              {index + 1} / {images.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
