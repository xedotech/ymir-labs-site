import { cx } from "@/lib/cx";
import styles from "./StructureTree.module.css";

// The organisation as a nested list (BRIEF §2). REN sits outside the tree on purpose.

export function StructureTree({ className }: { className?: string }) {
  return (
    <div className={cx(styles.wrap, className)}>
      <ul className={styles.tree}>
        <li>
          <strong>Nutin Technologies</strong>, the parent company
          <ul>
            <li>
              <strong>Ymir Labs</strong>, its AI research lab
              <ul>
                <li>
                  <strong>Candid</strong>, the lab&rsquo;s first product, to be built after funding
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
      <p className={styles.separate}>
        <strong>REN</strong> sits outside this structure: a solo proof of concept by the founder.
      </p>
    </div>
  );
}
