import { useEffect, useRef } from "react";
import { FEATURED_WORK } from "../data/selectedWorks";
import styles from "../styles/home.module.css";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const VISIBILITY_THRESHOLD = 0.35;

export default function FeaturedProject() {
  const { video, poster, project } = FEATURED_WORK;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) {
      return;
    }

    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let isVisible = false;

    const syncPlayback = () => {
      const shouldPlay = isVisible && !motionQuery.matches;
      if (!shouldPlay) {
        videoElement.pause();
        return;
      }

      void videoElement.play().catch(() => undefined);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? false;
        syncPlayback();
      },
      { threshold: VISIBILITY_THRESHOLD },
    );

    observer.observe(videoElement);
    motionQuery.addEventListener("change", syncPlayback);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", syncPlayback);
      videoElement.pause();
    };
  }, []);

  return (
    <section
      className={styles.featuredProject}
      aria-label="Highlighted project"
    >
      <video
        ref={videoRef}
        className={styles.featuredVideo}
        src={video}
        poster={poster}
        aria-label={`${project.title} demo video`}
        width={540}
        height={960}
        preload="none"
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
