import StoreLinks from "./StoreLinks";
import styles from "../styles/home.module.css";
import type { SelectedWork } from "../types";

interface WorkCardProps {
  work: SelectedWork;
}

export default function WorkCard({ work }: WorkCardProps) {
  const {
    title,
    description,
    icon,
    appStoreUrl,
    playStoreUrl,
    websiteUrl,
    techs,
    screenshots,
    isScreenshotWide = false,
  } = work;
  const storeUrls = { appStoreUrl, playStoreUrl, websiteUrl };
  const screenshotClassName = isScreenshotWide
    ? styles.selectedWorkBoxWideImg
    : styles.selectedWorkBoxLongImg;

  return (
    <article className={styles.selectedWorkBox}>
      <div className={styles.selectedWorkBoxtitle}>
        <img
          src={icon}
          alt={`${title} logo`}
          className={styles.selectedWorkBoxIcon}
        />
        <div className={styles.selectedWorkBoxtitleDesc}>
          <h1>{title}</h1>
          <h2>{description}</h2>
        </div>
        <StoreLinks {...storeUrls} className={styles.selectedWorkBoxStore} />
      </div>

      <StoreLinks {...storeUrls} className={styles.selectedWorkBoxStoreMobile} />

      <div className={styles.selectedWorkBoxTech}>
        <ul>
          <li>{techs.join(", ")}</li>
        </ul>
      </div>

      <div className={styles.selectedWorkBoxImages}>
        {screenshots.map((screenshot) => (
          <img
            key={screenshot.alt}
            src={screenshot.src}
            alt={screenshot.alt}
            loading="lazy"
            className={screenshotClassName}
          />
        ))}
      </div>
    </article>
  );
}
