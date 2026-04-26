import styles from './CalorieBar.module.css'

export default function CalorieBar({ consumed, burned, goal }) {
  const pct = Math.min((consumed / goal) * 100, 100)
  const over = consumed > goal
  const remaining = Math.max(0, goal - consumed)

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <span className={styles.label}>Calorías del día</span>
        <span className={styles.frac} style={{ color: over ? 'var(--dan)' : '#f1f5f9' }}>
          {consumed} / {goal} kcal
        </span>
      </div>
      <div className={styles.barBg}>
        <div
          className={styles.barFill}
          style={{
            width: `${pct}%`,
            background: over ? 'var(--dan)' : 'var(--acc)',
          }}
        />
      </div>
      <div className={styles.trio}>
        <div className={styles.trioItem}>
          <span className={styles.trioVal}>{consumed}</span>
          <span className={styles.trioLbl}>Consumidas</span>
        </div>
        <div className={styles.trioItem}>
          <span className={styles.trioVal} style={{ color: over ? 'var(--dan)' : 'var(--acc)' }}>
            {remaining}
          </span>
          <span className={styles.trioLbl}>Restantes</span>
        </div>
        <div className={styles.trioItem}>
          <span className={styles.trioVal}>{burned}</span>
          <span className={styles.trioLbl}>Quemadas</span>
        </div>
      </div>
    </div>
  )
}
