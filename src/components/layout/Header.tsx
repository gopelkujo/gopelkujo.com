import ExternalLink from "../ui/ExternalLink";
import styles from "./layout.module.css";

const RESUME_URL =
  "https://drive.google.com/file/d/1hJn-O6h3Rz2AVMOPr6UByiigioWkM8QW/view?usp=sharing";

export default function Header() {
  return (
    <header className={styles.menuContainer}>
      <div className={styles.menuContent}>
        <a href="/">
          <h1>gopelkujo</h1>
        </a>
        <ExternalLink className={styles.menuResumeButton} href={RESUME_URL}>
          Resume
        </ExternalLink>
      </div>
    </header>
  );
}
