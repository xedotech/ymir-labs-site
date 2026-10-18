import { cx } from "@/lib/cx";
import styles from "./Logo.module.css";

// The founder's lockup (brand/logo_lockup_transparent.png), resized by scripts/brand-assets.mjs.
// "auto" swaps to the cream wordmark in dark mode; "cream" is for brown backgrounds.
const W = 462;
const H = 96;

export function Logo({ tone = "auto", className }: { tone?: "auto" | "cream"; className?: string }) {
  if (tone === "cream") {
    return <img className={cx(styles.logo, className)} src="/brand/lockup-cream.png" width={W} height={H} alt="Ymir Labs" />;
  }
  return (
    <picture className={cx(styles.picture, className)}>
      <source srcSet="/brand/lockup-cream.png" media="(prefers-color-scheme: dark)" />
      <img className={styles.logo} src="/brand/lockup-ink.png" width={W} height={H} alt="Ymir Labs" />
    </picture>
  );
}

// Official Nutin Technologies logo (brand/nutin_logo_official.png), as a transparent derivative.
const NW = 363;

export function NutinLogo({ tone = "auto", className }: { tone?: "auto" | "cream"; className?: string }) {
  if (tone === "cream") {
    return <img className={cx(styles.logo, className)} src="/brand/nutin-cream.png" width={NW} height={H} alt="Nutin Technologies" />;
  }
  return (
    <picture className={cx(styles.picture, className)}>
      <source srcSet="/brand/nutin-cream.png" media="(prefers-color-scheme: dark)" />
      <img className={styles.logo} src="/brand/nutin-ink.png" width={NW} height={H} alt="Nutin Technologies" />
    </picture>
  );
}
