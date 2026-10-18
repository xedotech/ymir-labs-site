import { formatScore, renResults, renRound, type ResultRow, type Verdict } from "@/content/ren";
import { cx } from "@/lib/cx";
import styles from "./ResultsTable.module.css";

// The REN results as one accessible table. Each row carries a paired-dot chart
// (hollow = base model, filled = REN) on a shared 0 to 1 scale. The chart is a
// visual aid only; the numbers in the cells are the source of truth.

const verdictGlyph: Record<Verdict, string> = { better: "▲", "no-change": "=", "within-noise": "≈" };

function pct(v: number) {
  return `${(v * 100).toFixed(1)}%`;
}

function Score({ value, count }: ResultRow["base"]) {
  return (
    <>
      <span className={styles.value}>{formatScore({ value })}</span>
      {count ? <span className={styles.count}>{`${count[0]}/${count[1]}`}</span> : null}
    </>
  );
}

export function Dumbbell({ row, className }: { row: ResultRow; className?: string }) {
  const a = row.base.value;
  const b = row.ren.value;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const style = {
    "--base": pct(a),
    "--ren": pct(b),
    "--lo": pct(lo),
    "--span": pct(hi - lo),
  } as React.CSSProperties;
  return (
    <div className={cx(styles.dumbbell, row.verdict === "within-noise" && styles.noise, className)} style={style} aria-hidden="true">
      <span className={styles.track} />
      <span className={styles.connector} />
      <span className={cx(styles.dot, styles.dotBase)} />
      <span className={cx(styles.dot, styles.dotRen)} />
    </div>
  );
}

interface ResultsTableProps {
  ids?: string[];
  caption?: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function ResultsLegend({ className }: { className?: string }) {
  return (
    <ul className={cx(styles.legend, className)} aria-label="Chart key">
      <li>
        <span className={cx(styles.key, styles.keyBase)} aria-hidden="true" /> Base {renRound.baseModel}
      </li>
      <li>
        <span className={cx(styles.key, styles.keyRen)} aria-hidden="true" /> REN, round five
      </li>
      <li className={styles.legendScale}>Scale 0 to 1</li>
    </ul>
  );
}

export function ResultsTable({ ids, caption, className, compact }: ResultsTableProps) {
  const rows = ids ? renResults.filter((r) => ids.includes(r.id)) : renResults;
  return (
    <div className={cx(styles.wrap, compact && styles.compact, className)}>
      <table className={styles.table} role="table">
        {caption ? <caption className={styles.caption}>{caption}</caption> : null}
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col" className={styles.thMeasure}>
              Measure
            </th>
            <th role="columnheader" scope="col" className={styles.thNum}>
              Base
            </th>
            <th role="columnheader" scope="col" className={styles.thNum}>
              REN
            </th>
            <th role="columnheader" scope="col" className={styles.thChart}>
              <span className="visually-hidden">Comparison chart</span>
              <span className={styles.ticks} aria-hidden="true">
                <span>0</span>
                <span>0.5</span>
                <span>1</span>
              </span>
            </th>
            <th role="columnheader" scope="col" className={styles.thVerdict}>
              Verdict
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr key={row.id} role="row" className={cx(styles.row, row.verdict === "within-noise" && styles.rowNoise)}>
              <th role="rowheader" scope="row" className={styles.measure}>
                <span className={styles.measureName}>{row.measure}</span>
                <span className={styles.meta}>
                  {row.note ? <>{row.note} · </> : null}
                  <abbr title="number of test items">n</abbr>={row.n}
                </span>
              </th>
              <td role="cell" className={cx(styles.num, styles.base)} data-label="Base">
                <Score {...row.base} />
              </td>
              <td role="cell" className={cx(styles.num, styles.ren)} data-label="REN">
                <Score {...row.ren} />
              </td>
              <td role="cell" className={styles.chart}>
                <Dumbbell row={row} />
              </td>
              <td role="cell" className={styles.verdict}>
                <span className={styles.verdictPill} data-verdict={row.verdict}>
                  <span aria-hidden="true" className={styles.verdictGlyph}>
                    {verdictGlyph[row.verdict]}
                  </span>
                  {row.verdictLabel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
