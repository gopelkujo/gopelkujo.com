import profileImage from "../../../assets/images/profile.jpeg";
import styles from "../styles/home.module.css";

const GREETING = "Hallo. I am Gopel 👋🏻";

export default function Hero() {
  return (
    <section className={styles.greetContainer}>
      <div className={styles.greetAndTourTextContainer}>
        <span className={styles.greetText}>{GREETING}</span>
        <span className={styles.takeATourText}>
          I'm Mochamad Nauval Dwisatya, a software engineer with 3+ years
          experience. I like build things that people use.
          <br />
          <br />
          Currently work at AAIL.
        </span>
      </div>
      <img
        src={profileImage}
        alt="Gopel Kujo"
        className={styles.profileImage}
      />
    </section>
  );
}
