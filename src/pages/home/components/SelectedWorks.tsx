import WorkCard from "./WorkCard";
import FeaturedProject from "./FeaturedProject";
import { SELECTED_WORKS } from "../data/selectedWorks";
import styles from "../styles/home.module.css";

export default function SelectedWorks() {
  return (
    <section className={styles.pageContainer}>
      <div className={styles.selectedWork}>Some of My Selected Works</div>
      <FeaturedProject />
      {SELECTED_WORKS.map((work) => (
        <WorkCard key={work.title} work={work} />
      ))}
    </section>
  );
}
