import { useState } from 'react'
import { ACCENT_COLORS, BG_COLORS } from '../constants.js'
import styles from './SettingsPanel.module.css'

export default function SettingsPanel({ state, onAccent, onBg, onGoal, onClose }) {
  const [goalVal, setGoalVal] = useState(state.goal)

  return (
    <div className={styles.wrap}>
      <div className={styles.box}>
        <h2 className={styles.title}>⚙️ Configuración</h2>

        {/* ACCENT */}
        <div className={styles.group}>
          <div className={styles.lbl}>Color de acento</div>
          <div className={styles.swatches}>
            {ACCENT_COLORS.map(c => (
              <div
                key={c}
                className={styles.swatch}
                style={{ background: c, borderColor: state.accent === c ? 'white' : 'transparent' }}
                onClick={() => onAccent(c)}
              />
            ))}
          </div>
        </div>

        {/* BG */}
        <div className={styles.group}>
          <div className={styles.lbl}>Color de fondo</div>
          <div className={styles.bgSwatches}>
            {BG_COLORS.map(b => (
              <div
                key={b.bg}
                className={styles.bgSwatch}
                style={{ background: b.bg, borderColor: state.bg === b.bg ? 'white' : 'transparent' }}
                onClick={() => onBg(b.bg, b.s1)}
              />
            ))}
          </div>
        </div>

        {/* GOAL */}
        <div className={styles.group}>
          <div className={styles.lbl}>Meta calórica diaria</div>
          <div className={styles.rangeRow}>
            <span>Calorías objetivo</span>
            <span className={styles.rangeVal}>{goalVal} kcal</span>
          </div>
          <input
            type="range" min="800" max="4000" step="50"
            value={goalVal}
            onChange={e => setGoalVal(+e.target.value)}
          />
        </div>

        <button className={styles.saveBtn} onClick={() => { onGoal(goalVal); onClose() }}>
          Guardar cambios
        </button>
        <button className={styles.cancelBtn} onClick={onClose}>Cancelar</button>
      </div>
    </div>
  )
}
