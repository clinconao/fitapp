import { useState, useRef } from 'react'
import { MEAL_TYPES, MEAL_COLORS, ANTHROPIC_API, MODEL } from '../constants.js'
import styles from './FoodTab.module.css'

export default function FoodTab({ meals, onAdd, onDelete, onClear }) {
  const [mealType, setMealType] = useState('desayuno')
  const [text, setText] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoSrc, setPhotoSrc] = useState(null)
  const [aiResp, setAiResp] = useState('')
  const [loading, setLoading] = useState(false)
  const fileRef = useRef()
  const taRef = useRef()

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      setPhoto(ev.target.result.split(',')[1])
      setPhotoSrc(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  async function analyze() {
    if (!text.trim() && !photo) return
    setLoading(true)
    setAiResp('')
    try {
      let messages
      if (photo) {
        messages = [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: photo } },
            { type: 'text', text: `Analiza este plato en español. Responde SOLO: "🍽 [nombre]: ~[N] kcal | P:[X]g C:[X]g G:[X]g". ${text ? 'Contexto: ' + text : ''} Muy conciso.` },
          ],
        }]
      } else {
        messages = [{
          role: 'user',
          content: `Analiza para persona IMC 34.2, meta 1992 kcal: "${text}". Responde SOLO: "🍽 [nombre]: ~[N] kcal | P:[X]g C:[X]g G:[X]g". Muy conciso.`,
        }]
      }

      const res = await fetch(ANTHROPIC_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: MODEL, max_tokens: 150, messages }),
      })
      const data = await res.json()
      const reply = data.content?.[0]?.text || 'No se pudo analizar.'
      setAiResp(reply)

      const match = reply.match(/~(\d+)\s*kcal/i)
      if (match) {
        onAdd(text || 'Plato fotografiado', parseInt(match[1]), mealType)
      }
      setPhoto(null)
      setPhotoSrc(null)
      setText('')
    } catch {
      setAiResp('Error de conexión. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); analyze() }
  }

  return (
    <div className={styles.wrap}>
      {/* AI INPUT CARD */}
      <div className={styles.card}>
        <div className={styles.chips}>
          {MEAL_TYPES.map(mt => (
            <button
              key={mt.id}
              className={`${styles.chip} ${mealType === mt.id ? styles.chipOn : ''}`}
              onClick={() => setMealType(mt.id)}
            >
              {mt.label}
            </button>
          ))}
        </div>
        <div className={styles.inputRow}>
          <textarea
            ref={taRef}
            className={styles.ta}
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKey}
            placeholder="¿Qué comiste? ej: arroz con pollo y ensalada"
            rows={1}
            onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 88) + 'px' }}
          />
          <button className={styles.camBtn} onClick={() => fileRef.current?.click()}>📷</button>
          <button className={styles.sendBtn} onClick={analyze} disabled={loading}>↑</button>
        </div>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handlePhoto} />
        {photoSrc && <img src={photoSrc} className={styles.photoPrev} alt="foto" />}
        {(loading || aiResp) && (
          <div className={styles.aiResp}>
            {loading
              ? <div className={styles.dots}><span /><span /><span /></div>
              : <span>{aiResp}</span>
            }
          </div>
        )}
      </div>

      {/* LOG */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <span>Registro de hoy</span>
          <button onClick={onClear} className={styles.clearBtn}>Limpiar</button>
        </div>
        {meals.length === 0
          ? <p className={styles.empty}>Sin comidas registradas aún.<br />¡Describe o fotografía tu plato! 🥗</p>
          : meals.map((m, i) => (
            <div key={i} className={styles.mealItem}>
              <div className={styles.mealDot} style={{ background: MEAL_COLORS[m.type] || 'var(--acc)' }} />
              <div className={styles.mealInfo}>
                <span className={styles.mealName}>{m.name}</span>
                <span className={styles.mealMeta}>{m.type} · {m.time}</span>
              </div>
              <span className={styles.mealKcal}>{m.cals}</span>
              <button className={styles.delBtn} onClick={() => onDelete(i)}>✕</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}
