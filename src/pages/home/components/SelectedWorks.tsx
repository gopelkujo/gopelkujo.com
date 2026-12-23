import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import { OTHER_PROJECTS } from "../data/otherProjects";
import styles from "../styles/home.module.css";

export default function SelectedWorks() {
  return (
    <section className={styles.pageContainer}>
      <div className={styles.selectedWork}>Some of My Selected Works</div>
      <FeaturedProject />
      <div className={styles.projectsSection}>
        <h2 className={styles.projectsHeading}>Other Projects</h2>
        <div className={styles.projectsGrid}>
          {OTHER_PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
