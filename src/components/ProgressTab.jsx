import { DAYS } from '../constants.js'
import styles from './ProgressTab.module.css'

export default function ProgressTab({ state }) {
  const { meals, burned, sleepH, goal, consumed, calWeek } = state
  const remaining = Math.max(0, goal - consumed)
  const weekData = [...calWeek.slice(0, 6), consumed]
  const maxCal = Math.max(...weekData, goal, 1)

  return (
    <div className={styles.wrap}>
      {/* STAT GRID */}
      <div className={styles.grid}>
        <div className={styles.box}>
          <span className={styles.val} style={{ color: 'var(--acc)' }}>{meals.length}</span>
          <span className={styles.lbl}>Comidas hoy</span>
        </div>
        <div className={styles.box}>
          <span className={styles.val} style={{ color: 'var(--dan)' }}>{burned}</span>
          <span className={styles.lbl}>kcal quemadas</span>
        </div>
        <div className={styles.box}>
          <span className={styles.val} style={{ color: 'var(--info)' }}>{sleepH.toFixed(1)}h</span>
          <span className={styles.lbl}>Sueño anoche</span>
        </div>
        <div className={styles.box}>
          <span className={styles.val} style={{ color: 'var(--warn)' }}>{remaining}</span>
          <span className={styles.lbl}>kcal restantes</span>
        </div>
      </div>

      {/* WEEKLY CHART */}
      <div className={styles.card}>
        <div className={styles.title}>Calorías esta semana</div>
        <div className={styles.bars}>
          {weekData.map((c, i) => {
            const h = Math.max(Math.round((c / maxCal) * 66), 4)
            const color = c > goal ? 'var(--dan)' : c > 0 ? 'var(--acc)' : 'rgba(255,255,255,.08)'
            return <div key={i} className={styles.bar} style={{ height: h, background: color }} />
          })}
        </div>
        <div className={styles.dayLbls}>
          {DAYS.map(d => <span key={d}>{d}</span>)}
        </div>
      </div>

      {/* GOAL CARD */}
      <div className={styles.card}>
        <div className={styles.title}>Tu plan</div>
        <div className={styles.goalRow}>
          <span className={styles.goalNum}>{goal}</span>
          <div>
            <div className={styles.goalUnit}>kcal / día</div>
            <div className={styles.goalSub}>Déficit 500 kcal · ~0.5 kg/semana</div>
          </div>
        </div>
        <p className={styles.goalNote}>
          Con IMC 34.2 y peso 112 kg, siguiendo este plan podrías alcanzar un peso saludable (~81 kg) en aproximadamente 14–16 meses de constancia.
        </p>
      </div>
    </div>
  )
}
