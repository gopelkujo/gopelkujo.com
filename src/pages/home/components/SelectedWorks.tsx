import { useState } from "react";
import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import ProjectLightbox from "./ProjectLightbox";
import { OTHER_PROJECTS } from "../data/otherProjects";
import styles from "../styles/home.module.css";
import type { OtherProject } from "../types";

export default function SelectedWorks() {
  const [activeProject, setActiveProject] = useState<OtherProject | null>(null);

  return (
    <section className={styles.pageContainer}>
      <div className={styles.selectedWork}>Some of My Selected Works</div>
      <FeaturedProject />
      <div className={styles.projectsSection}>
        <h2 className={styles.projectsHeading}>Other Projects</h2>
        <div className={styles.projectsGrid}>
          {OTHER_PROJECTS.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>
      {activeProject && (
        <ProjectLightbox
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
