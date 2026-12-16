import styles from './SquareToggle.module.css';

/**
 * An on/off switch that reads at a glance (Fernando, 2026-12-15): two square cells, OFF and ON, side
 * by side; the current one is filled black. Used for Express on Time & Place.
 */
export function SquareToggle({ label, isOn, onChange, disabled = false }: { label: string; isOn: boolean; onChange: (on: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={disabled}
      className={styles.toggle}
      data-on={isOn || undefined}
      onClick={() => onChange(!isOn)}
    >
      <span className={styles.cell} data-active={!isOn || undefined}>
        Off
      </span>
      <span className={styles.cell} data-active={isOn || undefined}>
        On
      </span>
    </button>
  );
}
