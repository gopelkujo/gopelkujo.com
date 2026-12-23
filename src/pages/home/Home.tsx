import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import Faq from "./components/Faq";
import styles from "./styles/home.module.css";

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      <Hero />
      <SelectedWorks />
      <Faq />
    </div>
  );
}
