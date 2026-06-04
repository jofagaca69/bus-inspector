import { useState } from 'react'

interface Props {
  selected: string | null
  onSelect: (id: string) => void
}

/* En la vista DELANTERA (mirando al bus de frente):
   - Lado IZQUIERDO del SVG = lado DERECHO del vehículo (Pasajeros)
   - Lado DERECHO del SVG  = lado IZQUIERDO del vehículo (Conductor)
   Por eso lights_front_right (pasajeros) va al cx=80 y lights_front_left (conductor) al cx=380 */

const C = {
  red:     '#C41C1C',
  redDark: '#8B0000',
  chrome:  '#D6D6D6',
  glass:   '#BFD4E8',
  glassEdge: '#8FADC8',
  roofGray:'#DCDCDC',
  black:   '#111111',
}

const zones = [
  { id: 'lights_front_right', label: 'Faro Der.\n(Pasajeros)', cx: 80,  x: 27,  side: 'left'  },
  { id: 'lights_front_left',  label: 'Faro Izq.\n(Conductor)', cx: 380, x: 332, side: 'right' },
]

function HeadlightZone({ x, sel, hov }: { x: number; sel: boolean; hov: boolean }) {
  const housing = sel ? '#2a1800' : hov ? '#200a0a' : '#111'
  const border  = sel ? '#fbbf24' : hov ? '#fca5a5' : '#D6D6D6'
  const glow    = sel ? '#f59e0b' : hov ? '#ef4444' : '#FDE68A'
  const glowOp  = sel ? 0.95 : hov ? 0.75 : 0.6
  return (
    <g>
      {/* Anillo pulsante — indica que es interactivo */}
      {!sel && !hov && (
        <rect x={x-6} y={255} width={110} height={68} rx={11} fill="none" stroke="#60a5fa" strokeWidth="2.5" className="zone-pulse" />
      )}
      {/* Glow externo en selección */}
      {(sel || hov) && (
        <rect x={x-4} y={258} width={106} height={62} rx={9}
          fill={sel ? '#f59e0b' : '#ef4444'} opacity="0.18" />
      )}
      {/* Housing */}
      <rect x={x} y={262} width={98} height={54} rx={6} fill={housing} stroke={border} strokeWidth="2" />
      {/* Main beam lens (circular) */}
      <circle cx={x+35} cy={291} r={20} fill={glow} opacity={glowOp} />
      <circle cx={x+35} cy={291} r={12} fill="white" opacity={sel ? 0.4 : 0.15} />
      <circle cx={x+35} cy={291} r={5}  fill="white" opacity={sel ? 0.7 : 0.3} />
      {/* DRL strip (top) */}
      <rect x={x+4} y={264} width={90} height={5} rx={2} fill={glow} opacity={sel ? 0.9 : 0.45} />
      {/* Turn signal (right side, amber) */}
      <rect x={x+60} y={264} width={34} height={52} rx={4}
        fill="#F59E0B" opacity={sel ? 0.8 : hov ? 0.5 : 0.25} />
      {/* Fog light strip (bottom) */}
      <rect x={x+4} y={308} width={52} height={5} rx={2} fill={glow} opacity={sel ? 0.7 : 0.35} />
    </g>
  )
}

export default function BusFrontView({ selected, onSelect }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)

  const zone = (id: string) => ({
    style: { cursor: 'pointer' },
    onClick: () => onSelect(id),
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered(null),
    role: 'button' as const,
    tabIndex: 0,
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') onSelect(id) },
  })

  return (
    <div className="diagram-container">
      <p className="diagram-hint">Los anillos azules indican componentes interactivos — tócalos para inspeccionarlos</p>

      <svg viewBox="0 0 460 430" xmlns="http://www.w3.org/2000/svg"
           className="bus-svg" aria-label="Vista delantera del bus — faros interactivos">

        {/* ── Sombra base ── */}
        <ellipse cx="230" cy="416" rx="195" ry="10" fill="#0a0a0a" opacity="0.3" />

        {/* ── Techo ── */}
        <rect x="22" y="8"  width="416" height="38" rx="14" fill={C.roofGray} />
        <rect x="32" y="13" width="396" height="26" rx="10" fill="#C8C8C8" />
        {/* Rack de equipaje */}
        <rect x="50" y="4"  width="360" height="10" rx="4" fill="#BEBEBE" stroke="#AAAAAA" strokeWidth="0.8" />
        {[70,120,170,220,270,320,370].map((x,i) => (
          <line key={i} x1={x} y1="4" x2={x} y2="12" stroke="#AAAAAA" strokeWidth="2" strokeLinecap="round" />
        ))}

        {/* ── Carrocería roja principal ── */}
        <rect x="22" y="40" width="416" height="357" rx="20" fill={C.red} />

        {/* ── Parabrisas panorámico ── */}
        <rect x="70" y="54"  width="320" height="200" rx="10" fill={C.glass} stroke={C.glassEdge} strokeWidth="2.5" opacity="0.92" />
        {/* Marco del parabrisas */}
        <rect x="70" y="54"  width="320" height="200" rx="10" fill="none" stroke="#9B1515" strokeWidth="6" />
        {/* Reflejo */}
        <rect x="78" y="62"  width="28"  height="184" rx="6"  fill="white" opacity="0.07" />
        <rect x="114" y="58" width="10"  height="192" rx="4"  fill="white" opacity="0.04" />
        {/* Limpiaparabrisas */}
        <line x1="80" y1="252" x2="222" y2="258" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="380" y1="252" x2="238" y2="258" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />
        {/* Espejo retrovisor interior */}
        <rect x="202" y="58" width="56" height="22" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1" />

        {/* ── Pilar A (columnas de parabrisas) ── */}
        <rect x="60"  y="54" width="12" height="200" rx="4" fill={C.redDark} />
        <rect x="388" y="54" width="12" height="200" rx="4" fill={C.redDark} />

        {/* ── Dirección de viraje en pilares ── */}
        <rect x="26" y="95" width="38" height="18" rx="4" fill="#F59E0B" opacity="0.75" />
        <rect x="396" y="95" width="38" height="18" rx="4" fill="#F59E0B" opacity="0.75" />

        {/* ── Barra cromada (divide parabrisas / parte baja) ── */}
        <rect x="22" y="257" width="416" height="8" fill={C.chrome} />

        {/* ── Rejilla central / parrilla ── */}
        <rect x="132" y="272" width="196" height="65" rx="5" fill={C.redDark} stroke="#6B0000" strokeWidth="1" />
        {[280,289,298,307,316,325].map((y, i) => (
          <line key={i} x1="136" y1={y} x2="324" y2={y} stroke="#6B0000" strokeWidth="1.5" />
        ))}

        {/* ── Placa de matrícula ── */}
        <rect x="167" y="280" width="126" height="28" rx="4" fill="white" stroke="#CCCCCC" strokeWidth="1" />
        <rect x="170" y="283" width="120" height="22" rx="3" fill="#F0F0FF" />
        <text x="230" y="298" textAnchor="middle" fontSize="11" fontWeight="700"
          fill="#111" fontFamily="monospace">ABC · 158</text>

        {/* ── Emblema / logo (centro superior barra) ── */}
        <rect x="210" y="254" width="40" height="14" rx="3" fill={C.redDark} stroke={C.chrome} strokeWidth="1" />

        {/* ── Parachoques cromado ── */}
        <rect x="22" y="390" width="416" height="20" rx="8" fill={C.chrome} stroke="#AEAEAE" strokeWidth="1" />
        <rect x="22" y="390" width="416" height="4" rx="2" fill="white" opacity="0.4" />

        {/* ═══════════════════════
            FAROS INTERACTIVOS
            ═══════════════════════ */}
        {zones.map(({ id, label, x }) => {
          const isSel = id === selected
          const isHov = id === hovered
          const lines = label.split('\n')
          return (
            <g key={id} aria-label={lines[0]} {...zone(id)}>
              <HeadlightZone x={x} sel={isSel} hov={isHov} />
              {isSel && <circle cx={x+49} cy={253} r="5" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
              {lines.map((line, li) => (
                <text key={li} x={x+49} y={350 + li*13} textAnchor="middle"
                  fontSize="9" fill={isSel ? '#fbbf24' : '#9ca3af'}
                  fontFamily="sans-serif" fontWeight={isSel ? 'bold' : 'normal'}>{line}</text>
              ))}
            </g>
          )
        })}

        {/* ── Etiquetas de perspectiva ── */}
        <text x="80"  y="422" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="sans-serif">← PASAJEROS</text>
        <text x="380" y="422" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="sans-serif">CONDUCTOR →</text>
        <text x="230" y="422" textAnchor="middle" fontSize="8" fill="#334155" fontFamily="sans-serif">Vista desde el frente</text>
      </svg>
    </div>
  )
}
