import type { PropsWithChildren } from "react";
import Header from "./Header";
import Footer from "./Footer";
import styles from "./layout.module.css";

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className={styles.baseLayout}>
      <Header />
      <main className={styles.content}>{children}</main>
      <Footer />
    </div>
  );
}
