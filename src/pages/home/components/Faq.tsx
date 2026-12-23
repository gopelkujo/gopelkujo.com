import { useState } from "react";
import ExternalLink from "../../../components/ui/ExternalLink";
import { FAQS } from "../data/faqs";
import styles from "../styles/home.module.css";

const MAIL_URL = "mailto:mn.dwisatya@gmail.com";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className={styles.faqSection} aria-label="Common questions">
      <div className={styles.faqSidebar}>
        <h2 className={styles.faqHeading}>
          Common
          <br />
          questions
        </h2>
        <p className={styles.faqSidebarTitle}>Have another question?</p>
        <p className={styles.faqSidebarDesc}>
          Feel free to reach out anytime — I&apos;m always happy to chat about
          engineering, projects, or new opportunities.
        </p>
        <ExternalLink href={MAIL_URL} className={styles.faqSidebarLink}>
          Get in touch &rarr;
        </ExternalLink>
      </div>

      <div className={styles.faqList}>
        {FAQS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;

          return (
            <div
              key={item.question}
              className={styles.faqItem}
              data-open={isOpen || undefined}
            >
              <button
                type="button"
                className={styles.faqQuestion}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
              >
                <span>{item.question}</span>
              </button>
              <div
                id={panelId}
                className={styles.faqAnswerWrapper}
                aria-hidden={!isOpen}
              >
                <div className={styles.faqAnswerInner}>
                  <p className={styles.faqAnswer}>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
