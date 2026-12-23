import { FEATURED_WORK } from "../data/selectedWorks";
import styles from "../styles/home.module.css";

export default function FeaturedProject() {
  const { video, project } = FEATURED_WORK;

  return (
    <section
      className={styles.featuredProject}
      aria-label="Highlighted project"
    >
      <video
        className={styles.featuredVideo}
        src={video}
        aria-label={`${project.title} demo video`}
        autoPlay
        loop
        muted
        playsInline
        controls
      />
      <div className={styles.featuredDetails}>
        <div className={styles.featuredHeader}>
          <img
            src={project.icon}
            alt={`${project.title} logo`}
            className={styles.selectedWorkBoxIcon}
          />
          <h3>{project.title}</h3>
        </div>
        <p>{project.description}</p>
        <ul className={styles.featuredTechs}>
          {project.techs.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
