import { useState } from 'react'
import { useStore } from './hooks/useStore.js'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import CalorieBar from './components/CalorieBar.jsx'
import FoodTab from './components/FoodTab.jsx'
import ExerciseTab from './components/ExerciseTab.jsx'
import SleepTab from './components/SleepTab.jsx'
import ProgressTab from './components/ProgressTab.jsx'
import SettingsPanel from './components/SettingsPanel.jsx'
import styles from './App.module.css'

const TABS = [
  { id: 'food',     label: '🍽 Comidas' },
  { id: 'exercise', label: '💪 Ejercicio' },
  { id: 'sleep',    label: '😴 Sueño' },
  { id: 'progress', label: '📊 Progreso' },
]

const NAV = [
  { id: 'food',     icon: '🍽', label: 'Comidas' },
  { id: 'exercise', icon: '💪', label: 'Ejercicio' },
  { id: 'sleep',    icon: '😴', label: 'Sueño' },
  { id: 'progress', icon: '📊', label: 'Progreso' },
]

export default function App() {
  const { state, update, addMeal, deleteMeal, clearMeals, addBurn, setSleep, setAccent, setBg } = useStore()
  const [screen, setScreen] = useState('welcome') // 'welcome' | 'app' | 'settings'
  const [activeTab, setActiveTab] = useState('food')

  const dateLabel = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })

  function startAt(tab) {
    setActiveTab(tab)
    setScreen('app')
  }

  if (screen === 'welcome') {
    return (
      <div className={styles.shell}>
        <WelcomeScreen
          name={state.name}
          goal={state.goal}
          imc={state.imc}
          onStart={startAt}
        />
      </div>
    )
  }

  if (screen === 'settings') {
    return (
      <div className={styles.shell}>
        <SettingsPanel
          state={state}
          onAccent={setAccent}
          onBg={setBg}
          onGoal={val => update({ goal: val })}
          onClose={() => setScreen('app')}
        />
      </div>
    )
  }

  return (
    <div className={styles.shell}>
      <div className={styles.app}>

        {/* TOP BAR */}
        <div className={styles.topbar}>
          <div>
            <div className={styles.topName}>
              Hola, <span>{state.name}</span> 👋
            </div>
            <div className={styles.topDate}>{dateLabel}</div>
          </div>
          <button className={styles.avatar} onClick={() => setScreen('settings')}>CL</button>
        </div>

        {/* IMC BANNER */}
        <div className={styles.imcBanner}>
          <div className={styles.imcPill}>
            <span className={styles.imcVal}>{state.imc}</span>
            <span className={styles.imcLbl}>IMC</span>
          </div>
          <div>
            <div className={styles.imcTitle}>Obesidad tipo I</div>
            <div className={styles.imcSub}>Peso ideal 61–81 kg · Déficit 500 kcal/día</div>
          </div>
        </div>

        {/* CALORIE BAR */}
        <CalorieBar consumed={state.consumed} burned={state.burned} goal={state.goal} />

        {/* TABS */}
        <div className={`${styles.tabs} hide-scroll`}>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`${styles.tab} ${activeTab === t.id ? styles.tabOn : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className={`${styles.content} hide-scroll`}>
          {activeTab === 'food' && (
            <FoodTab
              meals={state.meals}
              onAdd={addMeal}
              onDelete={deleteMeal}
              onClear={clearMeals}
            />
          )}
          {activeTab === 'exercise' && (
            <ExerciseTab onBurn={addBurn} />
          )}
          {activeTab === 'sleep' && (
            <SleepTab sleepH={state.sleepH} sleepData={state.sleepData} onSleep={setSleep} />
          )}
          {activeTab === 'progress' && (
            <ProgressTab state={state} />
          )}
        </div>

        {/* BOTTOM NAV */}
        <div className={styles.bnav}>
          {NAV.map(n => (
            <button
              key={n.id}
              className={`${styles.bnItem} ${activeTab === n.id ? styles.bnOn : ''}`}
              onClick={() => setActiveTab(n.id)}
            >
              <span className={styles.bnIcon}>{n.icon}</span>
              <span className={styles.bnLbl}>{n.label}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  )
}
