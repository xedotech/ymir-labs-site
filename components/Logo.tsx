import { cx } from "@/lib/cx";
import styles from "./Logo.module.css";

// The founder's lockup (brand/logo_lockup_transparent.png), resized by scripts/brand-assets.mjs.
// The site is light only, so there is one ink version of each logo.
const W = 462;
const H = 96;

export function Logo({ className }: { className?: string }) {
  return <img className={cx(styles.logo, className)} src="/brand/lockup-ink.png" width={W} height={H} alt="Ymir Labs" />;
}

// Official Nutin Technologies logo (brand/nutin_logo_official.png), as a transparent derivative.
const NW = 363;

export function NutinLogo({ className }: { className?: string }) {
  return <img className={cx(styles.logo, className)} src="/brand/nutin-ink.png" width={NW} height={H} alt="Nutin Technologies" />;
}
