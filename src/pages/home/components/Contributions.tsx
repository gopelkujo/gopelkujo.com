import ExternalLink from "../../../components/ui/ExternalLink";
import { CONTRIBUTIONS } from "../data/contributions";
import styles from "../styles/home.module.css";

export default function Contributions() {
  return (
    <section className={styles.contributionsWork}>
      <span className={styles.subTitle}>Contribution</span>

      {CONTRIBUTIONS.map((contribution) => (
        <div key={contribution.title} className={styles.contribution}>
          <div className={styles.contributionHeader}>
            <img
              src={contribution.logo}
              alt={`${contribution.title} logo`}
              className={styles.selectedWorkBoxIcon}
            />
            <div className={styles.contributionTitle}>
              <ExternalLink href={contribution.url}>
                {contribution.title}
              </ExternalLink>
              <h2>{contribution.description}</h2>
            </div>
          </div>
          <ul>
            {contribution.highlights.map((highlight) => (
              <li key={highlight.title}>
                <span>{highlight.title}</span>
                <p>{highlight.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
