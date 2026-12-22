import styles from "../styles/home.module.css";

export default function Quote() {
  return (
    <div className={styles.quoteBox}>
      <p>
        &quot;When you arise in the morning, think of what a precious privilege
        it is to be alive - to breathe, to think, to enjoy, to love.&quot;
      </p>
      <footer>— Aurelius, Marcus</footer>
    </div>
  );
}
