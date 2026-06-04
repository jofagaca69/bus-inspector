import { useState } from 'react'

interface Props {
  selected: string | null
  onSelect: (id: string) => void
}

/* ── Paleta (identidad Cootranszipa) ── */
const C = {
  white:     '#F4F4F4',
  red:       '#C41C1C',
  redDark:   '#8B0000',
  chrome:    '#D6D6D6',
  glass:     '#BFD4E8',
  glassEdge: '#8FADC8',
  roofGray:  '#DCDCDC',
  black:     '#111111',
  axle:      '#2D3748',
}

/* ── Llanta con aro y pernos ── */
function Tire({ cx, cy, isSel, isHov }: { cx: number; cy: number; isSel: boolean; isHov: boolean }) {
  const fill   = isSel ? '#f59e0b' : isHov ? '#fca5a5' : '#1e293b'
  const stroke = isSel ? '#fbbf24' : isHov ? '#f87171' : '#475569'
  return (
    <>
      {/* Anillo pulsante — indica que es interactivo */}
      {!isSel && !isHov && <circle cx={cx} cy={cy} r="76" fill="none" stroke="#60a5fa" strokeWidth="2.5" className="zone-pulse" />}
      {(isSel || isHov) && <circle cx={cx} cy={cy} r="80" fill={isSel ? '#f59e0b' : '#ef4444'} opacity="0.1" />}
      <circle cx={cx} cy={cy} r="68" fill={fill} stroke={stroke} strokeWidth="7" />
      <circle cx={cx} cy={cy} r="34" fill="#0d1117" stroke="#374151" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="10" fill="#374151" />
      {[0,60,120,180,240,300].map(deg => {
        const rad = deg * Math.PI / 180
        return <circle key={deg} cx={cx + Math.cos(rad)*22} cy={cy + Math.sin(rad)*22} r="4" fill="#6b7280" />
      })}
      {isSel && <circle cx={cx} cy={cy - 80} r="7" fill="#f59e0b" stroke="#fbbf24" strokeWidth="2" />}
    </>
  )
}

/* ── Disco de freno ── */
function BrakeDisc({ cx, cy, isSel, isHov }: { cx: number; cy: number; isSel: boolean; isHov: boolean }) {
  const col = isSel ? '#f59e0b' : isHov ? '#f87171' : '#64748b'
  const bg  = isSel ? '#78350f' : isHov ? '#450a0a' : '#0d1117'
  return (
    <>
      {/* Zona táctil invisible (grande para mobile) */}
      <circle cx={cx} cy={cy} r="40" fill="transparent" />
      {!isSel && !isHov && <circle cx={cx} cy={cy} r="27" fill="none" stroke="#60a5fa" strokeWidth="2" className="zone-pulse" />}
      {(isSel || isHov) && <circle cx={cx} cy={cy} r="27" fill={isSel ? '#f59e0b' : '#ef4444'} opacity="0.15" />}
      <circle cx={cx} cy={cy} r="20" fill={bg} stroke={col} strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="8"  fill={bg} stroke={col} strokeWidth="1.5" />
      {[0,45,90,135,180,225,270,315].map(deg => {
        const r = deg * Math.PI / 180
        return <line key={deg} x1={cx+Math.cos(r)*9} y1={cy+Math.sin(r)*9}
                               x2={cx+Math.cos(r)*19} y2={cy+Math.sin(r)*19}
                               stroke={col} strokeWidth="1.5" />
      })}
      {isSel && <circle cx={cx} cy={cy - 30} r="5" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
    </>
  )
}

export default function BusLateralLeft({ selected, onSelect }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)

  const zone = (id: string) => ({
    style: { cursor: 'pointer' },
    onClick:      () => onSelect(id),
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered(null),
    role: 'button' as const,
    tabIndex: 0,
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') onSelect(id) },
  })

  const isSel = (id: string) => id === selected
  const isHov = (id: string) => id === hovered

  return (
    <div className="diagram-container">
      <p className="diagram-hint">Los anillos azules indican componentes interactivos — tócalos para inspeccionarlos</p>
      <div className="diagram-legend">
        <span className="legend-item"><span className="legend-dot legend-tire" />Llantas</span>
        <span className="legend-item"><span className="legend-dot legend-brake" />Frenos</span>
      </div>

      <svg viewBox="0 0 520 500" className="bus-svg" aria-label="Vista lateral izquierda del bus">

        {/* ══════════════════ CARROCERÍA ══════════════════ */}

        {/* Rack de equipaje en techo */}
        <rect x="130" y="4"  width="290" height="10" rx="4" fill="#BEBEBE" stroke="#AAAAAA" strokeWidth="0.8" />
        {[148,196,244,292,340,388].map((x,i) => (
          <line key={i} x1={x} y1="4" x2={x} y2="14" stroke="#AAAAAA" strokeWidth="2" strokeLinecap="round" />
        ))}

        {/* Techo */}
        <rect x="118" y="12" width="304" height="18" rx="8" fill={C.roofGray} />

        {/* Cuerpo blanco (superior) */}
        <rect x="130" y="26" width="312" height="112" fill={C.white} />

        {/* Cuerpo rojo (inferior) */}
        <rect x="130" y="138" width="312" height="70" fill={C.red} />

        {/* Franja cromada divisoria */}
        <rect x="130" y="134" width="312" height="6" fill={C.chrome} />
        <rect x="130" y="133" width="312" height="1.5" fill="white" opacity="0.7" />

        {/* ── Nariz delantera (izquierda) ── */}
        <path d="
          M 130,26
          Q 95,26 76,48
          Q 58,70 56,100
          L 54,155
          Q 52,182 56,202
          L 58,214
          Q 62,222 74,224
          L 130,224
          Z
        " fill={C.red} />

        {/* Parabrisas panorámico */}
        <path d="
          M 126,32
          Q 96,32 78,54
          Q 62,74 60,104
          L 58,132
          L 126,132
          Z
        " fill={C.glass} stroke={C.glassEdge} strokeWidth="1.8" opacity="0.92" />
        {/* Marco parabrisas */}
        <path d="M 126,32 Q 96,32 78,54 Q 62,74 60,104 L 58,132 L 62,132 L 64,104 Q 66,76 82,56 Q 100,36 128,36 Z"
          fill="#333" opacity="0.35" />
        {/* Reflejo parabrisas */}
        <path d="M 112,38 Q 92,52 80,80 L 80,110 Q 88,80 100,62 Z" fill="white" opacity="0.13" />
        {/* Limpiaparabrisas */}
        <line x1="62" y1="134" x2="118" y2="142" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />

        {/* Faros delanteros */}
        <rect x="58"  y="202" width="50" height="13" rx="4" fill="#FDE68A" stroke="#FCD34D" strokeWidth="1" opacity="0.95" />
        <rect x="58"  y="216" width="50" height="8"  rx="3" fill="#FCA5A5" opacity="0.75" />
        {/* Luz indicadora lateral delantera */}
        <rect x="128" y="28"  width="5"  height="16" rx="2" fill="#FDE68A" opacity="0.8" />

        {/* Parachoques delantero */}
        <path d="M 130,220 L 72,220 Q 54,220 52,208 L 51,200 Q 52,228 70,230 L 130,230 Z" fill={C.chrome} />

        {/* ── Cara trasera ── */}
        <rect x="442" y="26" width="38" height="182" rx="8" fill={C.redDark} stroke="#6B0000" strokeWidth="1" />
        {/* Luneta trasera */}
        <rect x="446" y="34" width="28" height="80" rx="5" fill={C.glass} stroke={C.glassEdge} strokeWidth="1" opacity="0.8" />
        {/* Reflejo luneta */}
        <rect x="449" y="38" width="8" height="72" rx="3" fill="white" opacity="0.07" />
        {/* Grilla del motor */}
        <rect x="446" y="130" width="30" height="72" rx="3" fill="#600000" />
        {[138,146,154,162,170,178,186,194].map((y,i) => (
          <line key={i} x1="449" y1={y} x2="473" y2={y} stroke="#8B0000" strokeWidth="1.2" opacity="0.6" />
        ))}
        {/* Luz trasera */}
        <rect x="469" y="38" width="9" height="38" rx="3" fill="#EF4444" stroke="#DC2626" strokeWidth="1" />
        <rect x="469" y="42" width="9" height="16" rx="2" fill="#FCA5A5" opacity="0.8" />
        {/* Parachoques trasero */}
        <rect x="442" y="206" width="38" height="14" rx="4" fill={C.chrome} />
        {/* Número de ruta */}
        <rect x="446" y="196" width="30" height="14" rx="3" fill={C.black} stroke={C.chrome} strokeWidth="0.8" />
        <text x="461" y="207" textAnchor="middle" fontSize="7" fontWeight="700" fill="white" fontFamily="monospace">158</text>

        {/* ── Ventanas (lado izquierdo — sin puerta) ── */}
        {[138, 208, 278, 348].map((x, i) => (
          <g key={i}>
            <rect x={x} y="32" width="60" height="96" rx="6" fill="#AEAEAE" />
            <rect x={x+3} y="35" width="54" height="90" rx="5"
              fill={C.glass} stroke={C.glassEdge} strokeWidth="1.2" opacity="0.9" />
            <rect x={x+7} y="38" width="12" height="84" rx="3" fill="white" opacity="0.08" />
          </g>
        ))}

        {/* ── Pilares de ventana ── */}
        <rect x="200" y="26" width="5" height="112" rx="2" fill="#CCCCCC" opacity="0.5" />
        <rect x="270" y="26" width="5" height="112" rx="2" fill="#CCCCCC" opacity="0.5" />
        <rect x="340" y="26" width="5" height="112" rx="2" fill="#CCCCCC" opacity="0.5" />

        {/* ── Branding "Cootranszipa" — blanco sobre rojo ── */}
        <text x="296" y="178" textAnchor="middle" fontSize="24" fontWeight="900"
          fontFamily="'Arial Black', Impact, sans-serif"
          fill="white" letterSpacing="-0.5" opacity="0.95">Cootranszipa</text>
        <rect x="182" y="183" width="228" height="2" rx="1" fill="white" opacity="0.3" />

        {/* SILA (fabricante) */}
        <text x="150" y="96" fontSize="9" fontWeight="600" fill="#999" fontFamily="sans-serif">SILA</text>

        {/* ── Faldón y piso ── */}
        <rect x="54" y="222" width="428" height="5"  rx="2" fill={C.chrome} opacity="0.8" />
        <rect x="76" y="226" width="385" height="16" rx="4" fill={C.black} />

        {/* ── Ejes ── */}
        {/* Delantero */}
        <line x1="165" y1="242" x2="165" y2="260" stroke={C.axle} strokeWidth="7" strokeLinecap="round" />
        <line x1="140" y1="242" x2="190" y2="242" stroke="#1f2937" strokeWidth="5" />
        {/* Trasero */}
        <line x1="390" y1="242" x2="390" y2="260" stroke={C.axle} strokeWidth="7" strokeLinecap="round" />
        <line x1="365" y1="242" x2="415" y2="242" stroke="#1f2937" strokeWidth="5" />

        {/* ════════════════════════════
            ZONAS INTERACTIVAS
            ════════════════════════════ */}

        {/* ── Llantas ── */}
        <g aria-label="Llanta delantera izquierda" {...zone('front_left')}>
          <Tire cx={165} cy={375} isSel={isSel('front_left')} isHov={isHov('front_left')} />
          <text x="165" y="458" textAnchor="middle" fontSize="14"
            fill={isSel('front_left') ? '#fbbf24' : '#94a3b8'}
            fontFamily="sans-serif" fontWeight={isSel('front_left') ? 'bold' : 'normal'}>
            Llanta Del. Izq.
          </text>
        </g>

        <g aria-label="Llanta trasera izquierda" {...zone('rear_left')}>
          <Tire cx={390} cy={375} isSel={isSel('rear_left')} isHov={isHov('rear_left')} />
          <text x="390" y="458" textAnchor="middle" fontSize="14"
            fill={isSel('rear_left') ? '#fbbf24' : '#94a3b8'}
            fontFamily="sans-serif" fontWeight={isSel('rear_left') ? 'bold' : 'normal'}>
            Llanta Tras. Izq.
          </text>
        </g>

        {/* ── Frenos ── */}
        <g aria-label="Freno delantero" {...zone('brakes_front')}>
          <BrakeDisc cx={165} cy={272} isSel={isSel('brakes_front')} isHov={isHov('brakes_front')} />
          <text x="210" y="276" textAnchor="start" fontSize="11"
            fill={isSel('brakes_front') ? '#fbbf24' : '#94a3b8'} fontFamily="sans-serif">
            Freno Del.
          </text>
        </g>

        <g aria-label="Freno trasero" {...zone('brakes_rear')}>
          <BrakeDisc cx={390} cy={272} isSel={isSel('brakes_rear')} isHov={isHov('brakes_rear')} />
          <text x="345" y="276" textAnchor="end" fontSize="11"
            fill={isSel('brakes_rear') ? '#fbbf24' : '#94a3b8'} fontFamily="sans-serif">
            Freno Tras.
          </text>
        </g>

        {/* ── Etiqueta ── */}
        <text x="260" y="492" textAnchor="middle" fontSize="10" fill="#374151" fontFamily="sans-serif">
          ← Frente · Lateral Izquierda (Conductor)
        </text>
      </svg>
    </div>
  )
}
