import styles from "../styles/home.module.css";
import type { OtherProject } from "../types";

interface ProjectCardProps {
  project: OtherProject;
  onSelect: (project: OtherProject) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { title, description, images } = project;
  const cover = images[0];

  return (
    <button
      type="button"
      className={styles.projectCard}
      onClick={() => onSelect(project)}
      aria-label={`View ${title} gallery (${images.length} ${images.length === 1 ? "image" : "images"})`}
    >
      <div className={styles.projectCardBody}>
        <h3 className={styles.projectCardTitle}>{title}</h3>
        <p className={styles.projectCardDesc}>{description}</p>
      </div>
      <div className={styles.projectCardMedia}>
        <img src={cover.src} alt={cover.alt} loading="lazy" />
        {images.length > 1 && (
          <span className={styles.projectCardBadge}>
            {images.length} photos
          </span>
        )}
      </div>
    </button>
  );
}
