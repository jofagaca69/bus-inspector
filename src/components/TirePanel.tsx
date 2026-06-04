import type { TireInfo } from '../data/tireData'

interface Props {
  tire: TireInfo
  onClose: () => void
}

const statusIcon = {
  ok: { icon: '✓', cls: 'status-ok' },
  warning: { icon: '!', cls: 'status-warning' },
  critical: { icon: '✕', cls: 'status-critical' },
}

export default function TirePanel({ tire, onClose }: Props) {
  return (
    <div className="tire-panel" role="dialog" aria-label={`Información: ${tire.name}`}>
      <div className="panel-header">
        <div>
          <h2 className="panel-title">{tire.name}</h2>
          <p className="panel-position">{tire.position}</p>
        </div>
        <button className="close-btn" onClick={onClose} aria-label="Cerrar panel">✕</button>
      </div>

      <p className="panel-description">{tire.description}</p>

      {/* Tabla de verificación */}
      <section className="panel-section">
        <h3 className="section-title">Puntos de Verificación</h3>
        <div className="checks-list">
          {tire.checks.map((check, i) => (
            <div key={i} className="check-item">
              <p className="check-label">{check.label}</p>
              <div className="check-row">
                <span className={`status-badge ${statusIcon.ok.cls}`}>{statusIcon.ok.icon}</span>
                <span className="check-text">{check.ok}</span>
              </div>
              <div className="check-row">
                <span className={`status-badge ${statusIcon.warning.cls}`}>{statusIcon.warning.icon}</span>
                <span className="check-text">{check.warning}</span>
              </div>
              <div className="check-row">
                <span className={`status-badge ${statusIcon.critical.cls}`}>{statusIcon.critical.icon}</span>
                <span className="check-text">{check.critical}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Anomalías */}
      <section className="panel-section">
        <h3 className="section-title">Anomalías Comunes</h3>
        <ul className="anomaly-list">
          {tire.anomalies.map((a, i) => (
            <li key={i} className="anomaly-item">
              <span className="anomaly-dot" />
              {a}
            </li>
          ))}
        </ul>
      </section>

      {/* Tips */}
      <section className="panel-section">
        <h3 className="section-title">Recomendaciones del Conductor</h3>
        <ul className="tips-list">
          {tire.tips.map((t, i) => (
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
