import { useState } from 'react'
import BusDiagram from './components/BusDiagram'
import InfoPanel from './components/InfoPanel'
import { allComponents } from './data/index'
import './App.css'

export default function App() {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (id: string) => setSelected((prev) => (prev === id ? null : id))

  const selectedInfo = selected ? allComponents[selected] : null

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <span className="header-icon">🚌</span>
          <div>
            <h1 className="app-title">Bus Inspector</h1>
            <p className="app-subtitle">Guía técnica para conductores de servicio público</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className={`layout ${selectedInfo ? 'layout--with-panel' : ''}`}>
          <div className="diagram-wrapper">
            <div className="module-card">
              <h2 className="module-title">Inspección de Sistemas</h2>
              <p className="module-desc">
                Selecciona una llanta, disco de freno o el motor para ver sus puntos de verificación, anomalías y recomendaciones.
              </p>
              <BusDiagram selected={selected} onSelect={handleSelect} />
            </div>
          </div>

          {selectedInfo && (
            <div className="panel-wrapper">
              <InfoPanel component={selectedInfo} onClose={() => setSelected(null)} />
            </div>
          )}
        </div>

        {!selectedInfo && (
          <div className="empty-hint">
            <p>Toca un componente del diagrama para comenzar la inspección</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Bus Inspector · Material de apoyo para operadores de servicio público</p>
      </footer>
    </div>
  )
}
