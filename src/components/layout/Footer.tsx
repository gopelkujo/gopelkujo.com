import styles from "./layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Built with React and pure CSS. Copyright © {new Date().getFullYear()}.</p>
    </footer>
  );
}
