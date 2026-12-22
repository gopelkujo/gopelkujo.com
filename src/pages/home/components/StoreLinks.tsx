import ExternalLink from "../../../components/ui/ExternalLink";
import appStoreBadge from "../../../assets/images/badges/app-store.svg";
import googlePlayBadge from "../../../assets/images/badges/google-play.png";
import styles from "../styles/home.module.css";
import type { StoreUrls } from "../types";

interface StoreLinksProps extends StoreUrls {
  className?: string;
}

export default function StoreLinks({
  appStoreUrl,
  playStoreUrl,
  websiteUrl,
  className,
}: StoreLinksProps) {
  if (!appStoreUrl && !playStoreUrl && !websiteUrl) return null;

  return (
    <div className={className}>
      {appStoreUrl && (
        <ExternalLink href={appStoreUrl} style={{ marginRight: "0.5rem" }}>
          <img src={appStoreBadge} alt="Download on the App Store" />
        </ExternalLink>
      )}
      {playStoreUrl && (
        <ExternalLink href={playStoreUrl}>
          <img
            src={googlePlayBadge}
            alt="Get it on Google Play"
            loading="lazy"
          />
        </ExternalLink>
      )}
      {websiteUrl && (
        <ExternalLink href={websiteUrl} className={styles.visitWebsiteBox}>
          Visit Website
        </ExternalLink>
      )}
    </div>
  );
}
