import styles from "../styles/home.module.css";
import type { OtherProject } from "../types";

interface ProjectCardProps {
  project: OtherProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, cover } = project;

  return (
    <article className={styles.projectCard}>
      <div className={styles.projectCardBody}>
        <h3 className={styles.projectCardTitle}>{title}</h3>
        <p className={styles.projectCardDesc}>{description}</p>
      </div>
      <div className={styles.projectCardMedia}>
        <img src={cover} alt={`${title} preview`} loading="lazy" />
      </div>
    </article>
  );
}
