import { EXERCISES } from '../constants.js'
import styles from './ExerciseTab.module.css'

export default function ExerciseTab({ onBurn }) {
  function handleEx(ex) {
    if (window.confirm(`¿Realizaste este ejercicio? Se registrarán ~${ex.c} kcal quemadas.`)) {
      onBurn(ex.c)
    }
    window.open(ex.u, '_blank')
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.title}>Rutinas para bajar de peso 🔥</div>
        {EXERCISES.map((ex, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.thumb}>{ex.e}</div>
            <div className={styles.info}>
              <span className={styles.name}>{ex.n}</span>
              <span className={styles.meta}>{ex.t} · {ex.d} · ~{ex.c} kcal</span>
            </div>
            <button className={styles.btn} onClick={() => handleEx(ex)}>▶ Ver</button>
          </div>
        ))}
      </div>
    </div>
  )
}
