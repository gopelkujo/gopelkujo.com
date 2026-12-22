import ProjectCard from "./ProjectCard";
import { OTHER_PROJECTS } from "../data/otherProjects";
import styles from "../styles/home.module.css";

export default function OtherProjects() {
  return (
    <section className={styles.otherProjectBox}>
      <span className={styles.subTitle}>Other Project</span>
      <br />
      <div className={styles.projectContainer}>
        {OTHER_PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
