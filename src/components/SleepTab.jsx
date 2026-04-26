import { DAYS } from '../constants.js'
import styles from './SleepTab.module.css'

function sleepQuality(h) {
  if (h >= 8) return { bg: 'rgba(74,222,128,.15)', color: '#4ade80', label: '😴 Óptimo' }
  if (h >= 7) return { bg: 'rgba(74,222,128,.1)',  color: '#4ade80', label: '😊 Bueno' }
  if (h >= 5) return { bg: 'rgba(251,191,36,.15)', color: '#fbbf24', label: '😐 Regular' }
  return       { bg: 'rgba(248,113,113,.15)', color: '#f87171', label: '😓 Insuficiente' }
}

function barColor(h) {
  if (h >= 7) return '#4ade80'
  if (h >= 5) return '#fbbf24'
  return '#f87171'
}

export default function SleepTab({ sleepH, sleepData, onSleep }) {
  function calc(start, end) {
    if (!start || !end) return
    const [sh, sm] = start.split(':').map(Number)
    const [eh, em] = end.split(':').map(Number)
    let s = sh * 60 + sm, e = eh * 60 + em
    if (e <= s) e += 1440
    onSleep((e - s) / 60)
  }

  const q = sleepQuality(sleepH)
  const maxH = Math.max(...sleepData, 9)

  return (
    <div className={styles.wrap}>
      {/* TIME INPUTS */}
      <div className={styles.card}>
        <div className={styles.title}>¿Cuándo dormiste?</div>
        <div className={styles.inputs}>
          <div className={styles.grp}>
            <div className={styles.lbl}>Me acosté</div>
            <input type="time" className={styles.timeInp} defaultValue="23:30"
              onChange={e => {
                const en = document.getElementById('sl-end')?.value
                if (en) calc(e.target.value, en)
              }} />
          </div>
          <div className={styles.grp}>
            <div className={styles.lbl}>Me desperté</div>
            <input id="sl-end" type="time" className={styles.timeInp} defaultValue="07:30"
              onChange={e => {
                const st = document.getElementById('sl-start')?.value || '23:30'
                calc(st, e.target.value)
              }} />
          </div>
        </div>
        <div className={styles.result}>
          <div className={styles.big}>{sleepH.toFixed(1)}</div>
          <div className={styles.unit}>horas dormidas</div>
          <div className={styles.qual} style={{ background: q.bg, color: q.color }}>{q.label}</div>
        </div>
      </div>

      {/* WEEK CHART */}
      <div className={styles.card}>
        <div className={styles.title}>Semana</div>
        <div className={styles.bars}>
          {sleepData.map((h, i) => (
            <div
              key={i}
              className={styles.bar}
              style={{
                height: `${Math.max(Math.round((h / maxH) * 50), 4)}px`,
                background: barColor(h),
              }}
            />
          ))}
        </div>
        <div className={styles.dayLbls}>
          {DAYS.map(d => <span key={d}>{d}</span>)}
        </div>
      </div>

      {/* TIP */}
      <div className={styles.card} style={{ borderColor: 'rgba(74,222,128,.2)' }}>
        <div className={styles.title}>💡 Dato para Claudio</div>
        <p className={styles.tip}>
          Dormir poco eleva la <strong style={{ color: 'var(--acc)' }}>grelina</strong> (hambre +24%)
          y reduce la <strong style={{ color: 'var(--acc)' }}>leptina</strong> (saciedad).
          Dormir bien es parte esencial de tu plan de pérdida de peso.
        </p>
      </div>
    </div>
  )
}
