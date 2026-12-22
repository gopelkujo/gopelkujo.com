import ExternalLink from "../ui/ExternalLink";
import linkedinIcon from "../../assets/images/socials/linkedin.png";
import githubIcon from "../../assets/images/socials/github.png";
import xIcon from "../../assets/images/socials/x.png";
import gmailIcon from "../../assets/images/socials/gmail.png";
import styles from "./layout.module.css";

const SOCIAL_LINKS = [
  {
    title: "LinkedIn",
    icon: linkedinIcon,
    url: "https://www.linkedin.com/in/gopel-kujo/",
  },
  {
    title: "GitHub",
    icon: githubIcon,
    url: "https://github.com/gopelkujo/",
  },
  {
    title: "X (Twitter)",
    icon: xIcon,
    url: "https://twitter.com/kujoowannabee",
  },
  {
    title: "Gmail",
    icon: gmailIcon,
    url: "mailto:mn.dwisatya@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Built with React and pure CSS. Deployed on Vercel. Made with ❤</p>
      <div className={styles.footerContacts}>
        {SOCIAL_LINKS.map((socialLink) => (
          <ExternalLink key={socialLink.title} href={socialLink.url}>
            <img
              src={socialLink.icon}
              alt={socialLink.title}
              width={25}
              height={25}
            />
          </ExternalLink>
        ))}
      </div>
    </footer>
  );
}
