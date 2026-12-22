import ExternalLink from "../../../components/ui/ExternalLink";
import styles from "../styles/home.module.css";
import type { OtherProject } from "../types";

interface ProjectCardProps {
  project: OtherProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, cover, url, stacks } = project;

  return (
    <ExternalLink href={url}>
      <div className={styles.projectBox}>
        <img src={cover} alt={`${title} preview`} loading="lazy" />
        <h1>{title}</h1>
        <p>{description}</p>
        <ul>
          {stacks.map((stack) => (
            <li key={stack}>{stack}</li>
          ))}
        </ul>
      </div>
    </ExternalLink>
  );
}
