import styles from './WelcomeScreen.module.css'

const OPTIONS = [
  { tab: 'food',     icon: '🍽', name: 'Registrar comida',   desc: 'Analiza calorías con IA o foto del plato' },
  { tab: 'exercise', icon: '💪', name: 'Ver ejercicios',      desc: 'Rutinas de YouTube para bajar de peso' },
  { tab: 'sleep',    icon: '😴', name: 'Registrar sueño',     desc: 'Horas dormidas y calidad del descanso' },
  { tab: 'progress', icon: '📊', name: 'Mi progreso',         desc: 'Estadísticas y tendencias semanales' },
]

export default function WelcomeScreen({ name, goal, imc, onStart }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.emoji}>🌿</div>
        <h1 className={styles.title}>¡Hola, <span>{name}</span>!</h1>
        <p className={styles.meta}>IMC {imc} · Meta: <strong>{goal} kcal/día</strong></p>
        <p className={styles.sub}>Déficit 500 kcal · ~0.5 kg por semana</p>
        <div className={styles.actions}>
          {OPTIONS.map(o => (
            <button key={o.tab} className={styles.btn} onClick={() => onStart(o.tab)}>
              <span className={styles.btnIcon}>{o.icon}</span>
              <span>
                <span className={styles.btnName}>{o.name}</span>
                <span className={styles.btnDesc}>{o.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
