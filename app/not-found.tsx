import type { Metadata } from "next";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { Eyebrow } from "@/components/Eyebrow";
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
          <Eyebrow>404 · Not found</Eyebrow>
          <h1 id="nf-title">Nothing measured here.</h1>
          <p className="lede">
            This page doesn&rsquo;t exist, or it has moved. Everything that does exist is one click away.
          </p>
          <ButtonRow>
            <ButtonLink href="/">Home</ButtonLink>
            <ButtonLink href="/research" variant="secondary">
              Research
            </ButtonLink>
            <ButtonLink href="/ren" variant="secondary">
              REN results
            </ButtonLink>
            <ButtonLink href="/log" variant="secondary">
              Log
            </ButtonLink>
          </ButtonRow>
        </div>
      </div>
    </section>
  );
}
