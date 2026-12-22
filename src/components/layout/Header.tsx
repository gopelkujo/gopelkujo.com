import ExternalLink from "../ui/ExternalLink";
import styles from "./layout.module.css";

const HEADER_LINKS = [
  { title: "GitHub", url: "https://github.com/gopelkujo/" },
  { title: "LinkedIn", url: "https://www.linkedin.com/in/gopel-kujo/" },
  { title: "Mail", url: "mailto:mn.dwisatya@gmail.com" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1hJn-O6h3Rz2AVMOPr6UByiigioWkM8QW/view?usp=sharing";

export default function Header() {
  return (
    <header className={styles.menuContainer}>
      <div className={styles.menuContent}>
        <a href="/">
          <h1>gopelkujo</h1>
        </a>
        <nav aria-label="Contact">
          <ul className={styles.menuLinks}>
            {HEADER_LINKS.map((link) => (
              <li key={link.title}>
                <ExternalLink className={styles.menuTextLink} href={link.url}>
                  {link.title}
                </ExternalLink>
              </li>
            ))}
            <li>
              <ExternalLink className={styles.menuResumeButton} href={RESUME_URL}>
                Resume
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
