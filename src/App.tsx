import { useState } from 'react'
import BusLateralLeft  from './components/BusLateralLeft'
import BusLateralRight from './components/BusLateralRight'
import BusFrontView    from './components/BusFrontView'
import BusRearView     from './components/BusRearView'
import InfoPanel       from './components/InfoPanel'
import { allComponents } from './data/index'
import './App.css'

type View = 'left' | 'right' | 'front' | 'rear'

const viewConfig: Record<View, { label: string; title: string; desc: string }> = {
  left:  { label: 'Lat. Izq.',  title: 'Lateral Izquierda', desc: 'Llantas · Frenos · Conductor' },
  right: { label: 'Lat. Der.',  title: 'Lateral Derecha',   desc: 'Llantas · Frenos · Motor' },
  front: { label: 'Frente',     title: 'Vista Delantera',   desc: 'Faros y luces delanteras' },
  rear:  { label: 'Trasero',    title: 'Vista Trasera',     desc: 'Luces traseras' },
}

export default function App() {
  const [activeView, setActiveView] = useState<View>('left')
  const [selected, setSelected]     = useState<string | null>(null)

  const handleSelect = (id: string) => setSelected(prev => prev === id ? null : id)

  const handleViewChange = (view: View) => {
    setActiveView(view)
    setSelected(null)
  }

  const selectedInfo = selected ? allComponents[selected] : null
  const cfg = viewConfig[activeView]

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-logo">
            <span className="logo-badge">BI</span>
          </div>
          <div>
            <h1 className="app-title">Bus Inspector</h1>
            <p className="app-subtitle">Guía técnica para conductores</p>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="app-main">
        <div className={`layout ${selectedInfo ? 'layout--panel' : ''}`}>

          {/* ── Diagram card ── */}
          <div className="diagram-wrapper">
            <div className="module-card">

              {/* View tabs */}
              <div className="view-tabs" role="tablist">
                {(Object.keys(viewConfig) as View[]).map(v => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={activeView === v}
                    className={`view-tab${activeView === v ? ' active' : ''}`}
                    onClick={() => handleViewChange(v)}
                  >
                    {viewConfig[v].label}
                  </button>
                ))}
              </div>

              {/* View header */}
              <div className="view-header">
                <h2 className="module-title">{cfg.title}</h2>
                <p className="module-desc">{cfg.desc}</p>
              </div>

              {/* Diagram */}
              {activeView === 'left'  && <BusLateralLeft  selected={selected} onSelect={handleSelect} />}
              {activeView === 'right' && <BusLateralRight selected={selected} onSelect={handleSelect} />}
              {activeView === 'front' && <BusFrontView    selected={selected} onSelect={handleSelect} />}
              {activeView === 'rear'  && <BusRearView     selected={selected} onSelect={handleSelect} />}
            </div>
          </div>

          {/* ── Info panel ── */}
          {selectedInfo && (
            <>
              <div className="panel-overlay" aria-hidden="true" onClick={() => setSelected(null)} />
              <div className="panel-wrapper">
                <InfoPanel component={selectedInfo} onClose={() => setSelected(null)} />
              </div>
            </>
          )}
        </div>

        {!selectedInfo && (
          <p className="empty-hint">Toca un componente del diagrama para comenzar la inspección</p>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <p>Bus Inspector · Material de apoyo para conductores de servicio público</p>
      </footer>
    </div>
  )
}
