import type { ComponentInfo } from '../data/index'

interface Props {
  component: ComponentInfo
  onClose: () => void
}

const categoryMeta = {
  tire:   { label: 'Llantas', badgeCls: 'badge-tire'   },
  brake:  { label: 'Frenos',  badgeCls: 'badge-brake'  },
  engine: { label: 'Motor',   badgeCls: 'badge-engine' },
  lights: { label: 'Luces',   badgeCls: 'badge-lights' },
}

export default function InfoPanel({ component, onClose }: Props) {
  const meta = categoryMeta[component.category]

  return (
    <div className="info-panel" role="dialog" aria-label={`Información: ${component.name}`}>
      <div className="panel-drag-handle" aria-hidden="true" />

      <div className="panel-header">
        <div>
          <span className={`panel-category-badge ${meta.badgeCls}`}>{meta.label}</span>
          <h2 className="panel-title">{component.name}</h2>
          <p className="panel-position">{component.position}</p>
        </div>
        <button className="close-btn" onClick={onClose} aria-label="Cerrar panel">✕</button>
      </div>

      <p className="panel-description">{component.description}</p>

      <section className="panel-section">
        <h3 className="section-title">Puntos de Verificación</h3>
        <div className="checks-list">
          {component.checks.map((check, i) => (
            <div key={i} className="check-item">
              <p className="check-label">{check.label}</p>
              <div className="check-row">
                <span className="status-badge status-ok">✓</span>
                <span className="check-text">{check.ok}</span>
              </div>
              <div className="check-row">
                <span className="status-badge status-warning">!</span>
                <span className="check-text">{check.warning}</span>
              </div>
              <div className="check-row">
                <span className="status-badge status-critical">✕</span>
                <span className="check-text">{check.critical}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel-section">
        <h3 className="section-title">Anomalías Comunes</h3>
        <ul className="anomaly-list">
          {component.anomalies.map((a, i) => (
            <li key={i} className="anomaly-item">
              <span className="anomaly-dot" />
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel-section">
        <h3 className="section-title">Recomendaciones del Conductor</h3>
        <ul className="tips-list">
          {component.tips.map((t, i) => (
            <li key={i} className="tip-item">
              <span className="tip-icon">→</span>
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
