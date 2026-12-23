import profileImage from "../../../assets/images/profile.jpeg";
import styles from "../styles/home.module.css";

const GREETING = "Hello, nice to meet you. I am Gopel!";

const INTRODUCTION =
  "Hey! I'm Mochamad Nauval Dwisatya, but my stage name is Gopel Kujo. I'm a " +
  "software engineer with 3+ years of experience in the IT sector who loves " +
  "turning ideas and designs into clean, user-friendly apps. I really " +
  "enjoy coding because, let's be real, it just looks cool to me, haha. When " +
  "I'm not busy with code, you'll probably find me out exploring nature on my " +
  "motorcycle ─ it's the perfect escape!";

export default function Hero() {
  return (
    <section className={styles.greetContainer}>
      <div className={styles.greetAndTourTextContainer}>
        <span className={styles.greetText}>{GREETING}</span>
        <span className={styles.takeATourText}>{INTRODUCTION}</span>
      </div>
      <img
        src={profileImage}
        alt="Gopel Kujo"
        className={styles.profileImage}
      />
    </section>
  );
}
