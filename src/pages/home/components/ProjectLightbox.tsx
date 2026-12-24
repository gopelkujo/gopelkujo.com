import { useCallback, useEffect, useRef, useState } from "react";
import styles from "../styles/home.module.css";
import type { OtherProject } from "../types";

interface ProjectLightboxProps {
  project: OtherProject;
  onClose: () => void;
}

type Direction = "next" | "prev" | "none";

const CLOSE_DURATION_MS = 180;

export default function ProjectLightbox({
  project,
  onClose,
}: ProjectLightboxProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>("none");
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const { title, description, images } = project;
  const hasMultiple = images.length > 1;
  const current = images[index];

  const requestClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, CLOSE_DURATION_MS);
  }, [isClosing, onClose]);

  const showPrev = () => {
    setDirection("prev");
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const showNext = () => {
    setDirection("next");
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        requestClose();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        setDirection("prev");
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      } else if (hasMultiple && event.key === "ArrowRight") {
        setDirection("next");
        setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasMultiple, images.length, requestClose]);

  const imageTransitionClass =
    direction === "next"
      ? styles.lightboxImageNext
      : direction === "prev"
        ? styles.lightboxImagePrev
        : styles.lightboxImageFade;

  return (
    <div
      className={styles.lightboxBackdrop}
      data-closing={isClosing || undefined}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      onClick={requestClose}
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
            onClick={requestClose}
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
            key={current.src}
            src={current.src}
            alt={current.alt}
            className={`${styles.lightboxImage} ${imageTransitionClass}`}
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
