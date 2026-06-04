import { useState } from 'react'

interface Props {
  selected: string | null
  onSelect: (id: string) => void
}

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

function Tire({ cx, cy, isSel, isHov }: { cx: number; cy: number; isSel: boolean; isHov: boolean }) {
  const fill   = isSel ? '#f59e0b' : isHov ? '#fca5a5' : '#1e293b'
  const stroke = isSel ? '#fbbf24' : isHov ? '#f87171' : '#475569'
  return (
    <>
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

function BrakeDisc({ cx, cy, isSel, isHov }: { cx: number; cy: number; isSel: boolean; isHov: boolean }) {
  const col = isSel ? '#f59e0b' : isHov ? '#f87171' : '#64748b'
  const bg  = isSel ? '#78350f' : isHov ? '#450a0a' : '#0d1117'
  return (
    <>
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

function EngineIcon({ isSel, isHov }: { isSel: boolean; isHov: boolean }) {
  const col = isSel ? '#f59e0b' : isHov ? '#f87171' : '#64748b'
  const bg  = isSel ? '#78350f' : isHov ? '#450a0a' : '#0d1117'
  const cx = 462; const cy = 165
  return (
    <>
      <rect x={cx-16} y={cy-12} width="32" height="22" rx="3" fill={bg} stroke={col} strokeWidth="1.8" />
      {[-8,-2,4,10].map(ox => (
        <rect key={ox} x={cx+ox-2} y={cy-18} width="5" height="8" rx="1.5" fill={bg} stroke={col} strokeWidth="1.2" />
      ))}
      <rect x={cx+12} y={cy-3} width="7" height="3" rx="1.5" fill={bg} stroke={col} strokeWidth="1" />
      {[[-10,-6],[10,-6],[-10,6],[10,6]].map(([ox,oy],i) => (
        <circle key={i} cx={cx+ox} cy={cy+oy} r="1.5" fill={col} opacity="0.7" />
      ))}
    </>
  )
}

export default function BusLateralRight({ selected, onSelect }: Props) {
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
        <span className="legend-item"><span className="legend-dot legend-engine" />Motor</span>
      </div>

      <svg viewBox="0 0 520 500" className="bus-svg" aria-label="Vista lateral derecha del bus">

        {/* ══════════════════ CARROCERÍA ══════════════════ */}

        {/* Rack de equipaje */}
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

        {/* Franja cromada */}
        <rect x="130" y="134" width="312" height="6" fill={C.chrome} />
        <rect x="130" y="133" width="312" height="1.5" fill="white" opacity="0.7" />

        {/* ── Nariz delantera (izquierda, igual que el lado izquierdo) ── */}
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

        {/* Parabrisas */}
        <path d="
          M 126,32
          Q 96,32 78,54
          Q 62,74 60,104
          L 58,132
          L 126,132
          Z
        " fill={C.glass} stroke={C.glassEdge} strokeWidth="1.8" opacity="0.92" />
        <path d="M 126,32 Q 96,32 78,54 Q 62,74 60,104 L 58,132 L 62,132 L 64,104 Q 66,76 82,56 Q 100,36 128,36 Z"
          fill="#333" opacity="0.35" />
        <path d="M 112,38 Q 92,52 80,80 L 80,110 Q 88,80 100,62 Z" fill="white" opacity="0.13" />
        <line x1="62" y1="134" x2="118" y2="142" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />

        {/* Faros */}
        <rect x="58" y="202" width="50" height="13" rx="4" fill="#FDE68A" stroke="#FCD34D" strokeWidth="1" opacity="0.95" />
        <rect x="58" y="216" width="50" height="8"  rx="3" fill="#FCA5A5" opacity="0.75" />
        <rect x="128" y="28" width="5"  height="16" rx="2" fill="#FDE68A" opacity="0.8" />
        <path d="M 130,220 L 72,220 Q 54,220 52,208 L 51,200 Q 52,228 70,230 L 130,230 Z" fill={C.chrome} />

        {/* ── Cara trasera con motor ── */}
        <rect x="442" y="26" width="38" height="182" rx="8" fill={C.redDark} stroke="#6B0000" strokeWidth="1" />
        {/* Grilla motor (clickable zone visual) */}
        <rect x="446" y="130" width="30" height="72" rx="3"
          fill={isSel('engine') ? '#2a1000' : isHov('engine') ? '#200800' : '#600000'}
          stroke={isSel('engine') ? '#fbbf24' : isHov('engine') ? '#fca5a5' : '#8B0000'}
          strokeWidth={isSel('engine') || isHov('engine') ? 2 : 0.8} />
        {[138,146,154,162,170,178,186,194].map((y,i) => (
          <line key={i} x1="449" y1={y} x2="473" y2={y}
            stroke={isSel('engine') ? '#fbbf24' : isHov('engine') ? '#fca5a5' : '#8B0000'}
            strokeWidth="1.4" opacity={isSel('engine') || isHov('engine') ? 0.9 : 0.6} />
        ))}
        {/* Icono motor */}
        <EngineIcon isSel={isSel('engine')} isHov={isHov('engine')} />
        {/* Luneta */}
        <rect x="446" y="34" width="28" height="80" rx="5" fill={C.glass} stroke={C.glassEdge} strokeWidth="1" opacity="0.8" />
        {/* Luces traseras */}
        <rect x="469" y="38" width="9" height="38" rx="3" fill="#EF4444" stroke="#DC2626" strokeWidth="1" />
        <rect x="469" y="42" width="9" height="16" rx="2" fill="#FCA5A5" opacity="0.8" />
        {/* Parachoques trasero */}
        <rect x="442" y="206" width="38" height="14" rx="4" fill={C.chrome} />
        <rect x="446" y="196" width="30" height="14" rx="3" fill={C.black} stroke={C.chrome} strokeWidth="0.8" />
        <text x="461" y="207" textAnchor="middle" fontSize="7" fontWeight="700" fill="white" fontFamily="monospace">158</text>

        {/* ── Ventanas (lado derecho — CON PUERTA DE PASAJEROS) ── */}
        {/* Pequeña ventanilla delantera (antes de la puerta) */}
        <rect x="136" y="32" width="38" height="96" rx="5" fill="#AEAEAE" />
        <rect x="139" y="35" width="32" height="90" rx="4"
          fill={C.glass} stroke={C.glassEdge} strokeWidth="1.2" opacity="0.9" />

        {/* ── Puerta de pasajeros ── */}
        <rect x="178" y="26" width="5"  height="174" rx="2" fill={C.redDark} opacity="0.8" />
        <rect x="245" y="26" width="5"  height="174" rx="2" fill={C.redDark} opacity="0.8" />
        {/* Hoja izquierda puerta */}
        <rect x="181" y="30" width="30" height="168" rx="3"
          fill="#C41C1C" opacity="0.25" stroke="#8B0000" strokeWidth="1" />
        {/* Hoja derecha puerta */}
        <rect x="214" y="30" width="30" height="168" rx="3"
          fill="#C41C1C" opacity="0.25" stroke="#8B0000" strokeWidth="1" />
        {/* Escalón */}
        <rect x="178" y="208" width="72" height="14" rx="3" fill="#888" />
        <rect x="178" y="218" width="72" height="6"  rx="2" fill="#666" />
        {/* Manija puerta */}
        <rect x="241" y="108" width="4" height="32" rx="2" fill={C.chrome} opacity="0.9" />

        {/* Ventanas 2, 3, 4 (después de la puerta) */}
        {[256, 320, 384].map((x, i) => (
          <g key={i}>
            <rect x={x}   y="32" width="56" height="96" rx="6" fill="#AEAEAE" />
            <rect x={x+3} y="35" width="50" height="90" rx="5"
              fill={C.glass} stroke={C.glassEdge} strokeWidth="1.2" opacity="0.9" />
            <rect x={x+7} y="38" width="11" height="84" rx="3" fill="white" opacity="0.08" />
          </g>
        ))}

        {/* Pilares ventana */}
        <rect x="313" y="26" width="5" height="112" rx="2" fill="#CCCCCC" opacity="0.5" />
        <rect x="377" y="26" width="5" height="112" rx="2" fill="#CCCCCC" opacity="0.5" />

        {/* ── Branding "Cootranszipa" — blanco sobre rojo ── */}
        <text x="310" y="178" textAnchor="middle" fontSize="22" fontWeight="900"
          fontFamily="'Arial Black', Impact, sans-serif"
          fill="white" letterSpacing="-0.5" opacity="0.95">Cootranszipa</text>
        <rect x="196" y="183" width="228" height="2" rx="1" fill="white" opacity="0.3" />

        {/* ── Faldón y piso ── */}
        <rect x="54" y="222" width="428" height="5"  rx="2" fill={C.chrome} opacity="0.8" />
        <rect x="76" y="226" width="385" height="16" rx="4" fill={C.black} />

        {/* ── Ejes ── */}
        <line x1="165" y1="242" x2="165" y2="260" stroke={C.axle} strokeWidth="7" strokeLinecap="round" />
        <line x1="140" y1="242" x2="190" y2="242" stroke="#1f2937" strokeWidth="5" />
        <line x1="390" y1="242" x2="390" y2="260" stroke={C.axle} strokeWidth="7" strokeLinecap="round" />
        <line x1="365" y1="242" x2="415" y2="242" stroke="#1f2937" strokeWidth="5" />

        {/* ════════════════════════════
            ZONAS INTERACTIVAS
            ════════════════════════════ */}

        {/* ── Llantas ── */}
        <g aria-label="Llanta delantera derecha" {...zone('front_right')}>
          <Tire cx={165} cy={375} isSel={isSel('front_right')} isHov={isHov('front_right')} />
          <text x="165" y="458" textAnchor="middle" fontSize="14"
            fill={isSel('front_right') ? '#fbbf24' : '#94a3b8'}
            fontFamily="sans-serif" fontWeight={isSel('front_right') ? 'bold' : 'normal'}>
            Llanta Del. Der.
          </text>
        </g>

        <g aria-label="Llanta trasera derecha" {...zone('rear_right')}>
          <Tire cx={390} cy={375} isSel={isSel('rear_right')} isHov={isHov('rear_right')} />
          <text x="390" y="458" textAnchor="middle" fontSize="14"
            fill={isSel('rear_right') ? '#fbbf24' : '#94a3b8'}
            fontFamily="sans-serif" fontWeight={isSel('rear_right') ? 'bold' : 'normal'}>
            Llanta Tras. Der.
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

        {/* ── Motor (cara trasera) ── */}
        <g aria-label="Motor" {...zone('engine')}>
          {/* Hit area grande sobre la grilla */}
          <rect x="440" y="126" width="42" height="82" rx="4" fill="transparent" />
          {!isSel('engine') && !isHov('engine') && (
            <rect x="438" y="124" width="46" height="86" rx="5" fill="none" stroke="#60a5fa" strokeWidth="2" className="zone-pulse" />
          )}
          {/* Glow en selección */}
          {(isSel('engine') || isHov('engine')) && (
            <rect x="440" y="126" width="42" height="82" rx="4"
              fill={isSel('engine') ? '#f59e0b' : '#ef4444'} opacity="0.1" />
          )}
          {isSel('engine') && <circle cx="462" cy="120" r="5" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
          <text x="462" y="220" textAnchor="middle" fontSize="9"
            fill={isSel('engine') ? '#fbbf24' : '#9ca3af'} fontFamily="sans-serif"
            fontWeight={isSel('engine') ? 'bold' : 'normal'}>Motor</text>
        </g>

        {/* ── Etiqueta ── */}
        <text x="260" y="492" textAnchor="middle" fontSize="10" fill="#374151" fontFamily="sans-serif">
          ← Frente · Lateral Derecha (Pasajeros)
        </text>
      </svg>
    </div>
  )
}
