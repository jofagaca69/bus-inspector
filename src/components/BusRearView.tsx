import { useState } from 'react'

interface Props {
  selected: string | null
  onSelect: (id: string) => void
}

/* En la vista TRASERA (mirando al bus por detrás):
   - Lado IZQUIERDO del SVG = lado IZQUIERDO del vehículo (Conductor)
   - Lado DERECHO del SVG  = lado DERECHO del vehículo (Pasajeros)
   lights_rear_left (conductor) → izquierda del SVG
   lights_rear_right (pasajeros) → derecha del SVG */

const C = {
  white:    '#F4F4F4',
  red:      '#C41C1C',
  redDark:  '#8B0000',
  chrome:   '#D6D6D6',
  glass:    '#BFD4E8',
  glassEdge:'#8FADC8',
  roofGray: '#DCDCDC',
}

const zones = [
  { id: 'lights_rear_left',  label: 'Luces Izq.\n(Conductor)', x: 25  },
  { id: 'lights_rear_right', label: 'Luces Der.\n(Pasajeros)', x: 372 },
]

function TailLightZone({ x, sel, hov }: { x: number; sel: boolean; hov: boolean }) {
  const isRight = x > 200
  const border  = sel ? '#fbbf24' : hov ? '#fca5a5' : '#6B0000'
  const glow    = sel ? '#f59e0b' : hov ? '#ef4444' : '#DC2626'
  const glowOp  = sel ? 0.9 : hov ? 0.75 : 0.55

  return (
    <g>
      {/* Anillo pulsante — indica que es interactivo */}
      {!sel && !hov && (
        <rect x={x-5} y={35} width={72} height={210} rx={11} fill="none" stroke="#60a5fa" strokeWidth="2.5" className="zone-pulse" />
      )}
      {/* Glow externo */}
      {(sel || hov) && (
        <rect x={x-4} y={36} width={70} height={208} rx={10}
          fill={sel ? '#f59e0b' : '#ef4444'} opacity="0.14" />
      )}
      {/* Housing principal */}
      <rect x={x} y={40} width={62} height={200} rx={6}
        fill={sel ? '#2a1000' : '#0d0000'} stroke={border} strokeWidth="2" />

      {/* Bloque superior: luz de cola / posición */}
      <rect x={x+4} y={44} width={54} height={55} rx={4}
        fill={glow} opacity={glowOp * 0.7} />
      {/* Detalle interno: filamentos */}
      {[55,63,71].map((y,i) => (
        <line key={i} x1={x+8} y1={y} x2={x+52} y2={y}
          stroke="white" strokeWidth="0.8" opacity="0.12" />
      ))}

      {/* Bloque medio: luz de freno (STOP) */}
      <rect x={x+4} y={103} width={54} height={60} rx={4}
        fill={glow} opacity={glowOp} />
      {/* Texto "STOP" indicativo */}
      <text x={x+31} y={138} textAnchor="middle" fontSize="7" fontWeight="800"
        fill="white" fontFamily="sans-serif" opacity={sel || hov ? 0.9 : 0.4}>STOP</text>

      {/* Bloque inferior: direccional ámbar */}
      <rect x={x+4} y={167} width={54} height={30} rx={4}
        fill="#F59E0B" opacity={sel ? 0.85 : hov ? 0.6 : 0.4} />

      {/* Banda de reversa (blanca, abajo) */}
      <rect x={x+4} y={201} width={54} height={14} rx={3}
        fill="white" opacity={sel ? 0.7 : 0.25} />

      {/* Separadores entre bloques */}
      <line x1={x+2} y1={103} x2={x+60} y2={103} stroke={border} strokeWidth="1.5" />
      <line x1={x+2} y1={167} x2={x+60} y2={167} stroke={border} strokeWidth="1.5" />
      <line x1={x+2} y1={201} x2={x+60} y2={201} stroke={border} strokeWidth="1.5" />

      {/* Reflector en esquina exterior */}
      <rect x={isRight ? x+46 : x+4} y={225} width={12} height={12} rx={2}
        fill="#F59E0B" opacity={sel ? 0.8 : 0.35} />
    </g>
  )
}

export default function BusRearView({ selected, onSelect }: Props) {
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
           className="bus-svg" aria-label="Vista trasera del bus — luces interactivas">

        {/* ── Sombra base ── */}
        <ellipse cx="230" cy="416" rx="195" ry="10" fill="#0a0a0a" opacity="0.3" />

        {/* ── Techo ── */}
        <rect x="22" y="8"  width="416" height="38" rx="14" fill={C.roofGray} />
        <rect x="32" y="13" width="396" height="26" rx="10" fill="#C8C8C8" />
        {/* Rack */}
        <rect x="50" y="4"  width="360" height="10" rx="4" fill="#BEBEBE" stroke="#AAAAAA" strokeWidth="0.8" />
        {[70,120,170,220,270,320,370].map((x,i) => (
          <line key={i} x1={x} y1="4" x2={x} y2="12" stroke="#AAAAAA" strokeWidth="2" strokeLinecap="round" />
        ))}

        {/* ── Cuerpo blanco (parte superior) ── */}
        <rect x="22" y="40" width="416" height="222" rx="20" fill={C.white} />

        {/* ── Luneta trasera ── */}
        <rect x="92" y="54"  width="276" height="168" rx="10" fill={C.glass} stroke={C.glassEdge} strokeWidth="2" opacity="0.9" />
        <rect x="92" y="54"  width="276" height="168" rx="10" fill="none" stroke="#CCCCCC" strokeWidth="5" />
        {/* Reflejo */}
        <rect x="100" y="62" width="22" height="152" rx="5" fill="white" opacity="0.07" />
        {/* Defroster (líneas horizontales internas) */}
        {[90,104,118,132,146,160,174,188,200].map((y,i) => (
          <line key={i} x1="100" y1={y} x2="360" y2={y} stroke="#8FADC8" strokeWidth="0.6" opacity="0.3" />
        ))}

        {/* ── Barra cromada divisoria ── */}
        <rect x="22" y="264" width="416" height="8" fill={C.chrome} />

        {/* ── Cuerpo rojo (parte inferior) ── */}
        <rect x="22" y="272" width="416" height="118" rx="0" fill={C.red} />
        {/* Redondear solo las esquinas inferiores */}
        <rect x="22" y="368" width="416" height="22" rx="10" fill={C.red} />

        {/* ── Compartimiento motor / rejilla central ── */}
        <rect x="116" y="284" width="228" height="90" rx="5" fill={C.redDark} stroke="#6B0000" strokeWidth="1" />
        {[292,300,308,316,324,332,340,348,356,362].map((y,i) => (
          <line key={i} x1="120" y1={y} x2="340" y2={y} stroke="#6B0000" strokeWidth="1.5" />
        ))}
        <text x="230" y="282" textAnchor="middle" fontSize="8" fill="#6B0000" fontFamily="sans-serif"
          opacity="0.7" fontWeight="600">MOTOR</text>

        {/* ── Placa de matrícula trasera ── */}
        <rect x="168" y="302" width="124" height="28" rx="4" fill="white" stroke="#CCC" strokeWidth="1" />
        <rect x="171" y="305" width="118" height="22" rx="3" fill="#F0F0FF" />
        <text x="230" y="320" textAnchor="middle" fontSize="11" fontWeight="700"
          fill="#111" fontFamily="monospace">ABC · 158</text>

        {/* ── Escape ── */}
        <ellipse cx="358" cy="386" rx="14" ry="8" fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
        <ellipse cx="358" cy="383" rx="8"  ry="4" fill="#0d0d0d" />

        {/* ── Parachoques trasero cromado ── */}
        <rect x="22" y="390" width="416" height="20" rx="8" fill={C.chrome} stroke="#AEAEAE" strokeWidth="1" />
        <rect x="22" y="390" width="416" height="4"  rx="2" fill="white" opacity="0.4" />

        {/* ── Gancho de remolque ── */}
        <rect x="214" y="373" width="32" height="18" rx="4" fill="#2a2a2a" stroke="#444" strokeWidth="1" />
        <circle cx="230" cy="382" r="5" fill="#1a1a1a" stroke="#555" strokeWidth="1" />

        {/* ═══════════════════════
            LUCES TRASERAS INTERACTIVAS
            ═══════════════════════ */}
        {zones.map(({ id, label, x }) => {
          const isSel = id === selected
          const isHov = id === hovered
          const lines = label.split('\n')
          const labelX = x + 31
          return (
            <g key={id} aria-label={lines[0]} {...zone(id)}>
              <TailLightZone x={x} sel={isSel} hov={isHov} />
              {isSel && <circle cx={labelX} cy={32} r="5" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
              {lines.map((line, li) => (
                <text key={li} x={labelX} y={358 + li*13} textAnchor="middle"
                  fontSize="9" fill={isSel ? '#fbbf24' : '#9ca3af'}
                  fontFamily="sans-serif" fontWeight={isSel ? 'bold' : 'normal'}>{line}</text>
              ))}
            </g>
          )
        })}

        {/* ── Etiquetas de perspectiva ── */}
        <text x="56"  y="422" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="sans-serif">CONDUCTOR →</text>
        <text x="404" y="422" textAnchor="middle" fontSize="8" fill="#475569" fontFamily="sans-serif">← PASAJEROS</text>
        <text x="230" y="422" textAnchor="middle" fontSize="8" fill="#334155" fontFamily="sans-serif">Vista desde atrás</text>
      </svg>
    </div>
  )
}
