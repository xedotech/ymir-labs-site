import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="nf-title">
      <div className="container">
        <div className={styles.inner}>
          <h1 id="nf-title">Page not found</h1>
          <p className="lede">This page doesn&rsquo;t exist, or it has moved.</p>
          <div className="links">
            <ButtonLink href="/" variant="primary">
              Home
            </ButtonLink>
            <ButtonLink href="/research">Research</ButtonLink>
            <ButtonLink href="/ren">REN</ButtonLink>
            <ButtonLink href="/log">Log</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
