import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import OtherProjects from "./components/OtherProjects";
import Contributions from "./components/Contributions";
import Quote from "./components/Quote";
import styles from "./styles/home.module.css";

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      <Hero />
      <SelectedWorks />
      <OtherProjects />
      <Contributions />
      <Quote />
    </div>
  );
}
