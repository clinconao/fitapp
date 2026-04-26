# 🌿 FitLife – App de bienestar para Claudio

App React con Vite para tracking de calorías, ejercicio y sueño.  
Configurada con tu perfil: **IMC 34.2 · Meta 1992 kcal/día**.

## 🚀 Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar en desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:5173
```

## 📦 Build para producción

```bash
npm run build
npm run preview
```

## 📁 Estructura del proyecto

```
src/
├── App.jsx                    # Pantalla principal, navegación
├── App.module.css
├── main.jsx                   # Entry point
├── index.css                  # Variables CSS globales
├── constants.js               # Ejercicios, colores, config
├── hooks/
│   └── useStore.js            # Estado global (useState)
└── components/
    ├── WelcomeScreen.jsx      # Pantalla de bienvenida
    ├── CalorieBar.jsx         # Barra de calorías verde/roja
    ├── FoodTab.jsx            # Registro de comidas + IA
    ├── ExerciseTab.jsx        # Rutinas de YouTube
    ├── SleepTab.jsx           # Tracker de sueño
    ├── ProgressTab.jsx        # Estadísticas y gráficos
    └── SettingsPanel.jsx      # Configuración de colores/meta
```

## 🔑 API de IA

La app usa la API de Anthropic para analizar calorías de comidas descritas o fotografiadas.  
Asegúrate de que el navegador tenga acceso a `api.anthropic.com`.

## 📱 Instalar como PWA (iOS / Android)

1. Ejecuta `npm run build`
2. Sirve la carpeta `dist/` con cualquier servidor estático
3. Abre en Safari (iOS) o Chrome (Android)
4. **Compartir → Agregar a pantalla de inicio**

## ✨ Funciones

- ✅ Saludo personalizado con IMC y meta calórica
- ✅ Análisis de calorías por texto o foto (IA)
- ✅ Barra de calorías verde → roja al pasarse del objetivo
- ✅ Selector de tipo de comida (desayuno, almuerzo, cena, snack)
- ✅ 6 ejercicios con enlace a YouTube y registro de calorías quemadas
- ✅ Tracker de sueño con gráfico semanal y calidad
- ✅ Panel de progreso con estadísticas
- ✅ Configuración de color de acento y fondo
- ✅ CSS Modules para estilos encapsulados
