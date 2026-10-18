import { cx } from "@/lib/cx";
import styles from "./StructureTree.module.css";

// The organisation as a nested list (BRIEF §2). REN sits outside the tree on purpose.

export function StructureTree({ className }: { className?: string }) {
  return (
    <figure className={cx(styles.figure, className)}>
      <figcaption className="visually-hidden">How Nutin Technologies, Ymir Labs, Candid and REN relate</figcaption>
      <ul className={styles.tree}>
        <li>
          <div className={styles.node}>
            <span className={styles.name}>Nutin Technologies</span>
            <span className={styles.role}>Parent company. Technology for the intelligence economy.</span>
          </div>
          <ul>
            <li>
              <div className={cx(styles.node, styles.here)}>
                <span className={styles.name}>Ymir Labs</span>
                <span className={styles.role}>Its AI research lab. This site.</span>
              </div>
              <ul>
                <li>
                  <div className={styles.node}>
                    <span className={styles.name}>Candid</span>
                    <span className={styles.role}>The lab&rsquo;s flagship product. To be built after funding.</span>
                  </div>
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
      <div className={styles.separate}>
        <span className={styles.separateLabel}>Separate</span>
        <div className={styles.node}>
          <span className={styles.name}>REN</span>
          <span className={styles.role}>A solo proof of concept by the founder. Not part of Candid.</span>
        </div>
      </div>
    </figure>
  );
}
