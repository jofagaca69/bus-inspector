import { useState } from 'react'

interface Props {
  selected: string | null
  onSelect: (id: string) => void
}

/* ── Paleta de colores (identidad Cootranszipa) ── */
const C = {
  white:      '#F4F4F4',
  whiteDeep:  '#E8E8E8',
  red:        '#C41C1C',
  redDark:    '#8B0000',
  redMid:     '#A61515',
  chrome:     '#D6D6D6',
  chromeDark: '#AEAEAE',
  glass:      '#BFD4E8',
  glassEdge:  '#8FADC8',
  black:      '#111111',
  axle:       '#2D3748',
}

/* ── Zonas interactivas ── */
const tires = [
  { id: 'front_left',  cx: 182, cy: 392, label: 'Del. Izq.' },
  { id: 'front_right', cx: 182, cy: 462, label: 'Del. Der.' },
  { id: 'rear_left',   cx: 592, cy: 392, label: 'Tras. Izq.' },
  { id: 'rear_right',  cx: 592, cy: 462, label: 'Tras. Der.' },
]

const brakeZones = [
  { id: 'brakes_front', cx: 182, cy: 427, label: 'Frenos Del.' },
  { id: 'brakes_rear',  cx: 592, cy: 427, label: 'Frenos Tras.' },
]

function zoneColors(id: string, sel: string | null, hov: string | null) {
  if (id === sel) return { fill: '#f59e0b', stroke: '#fbbf24' }
  if (id === hov) return { fill: '#fca5a5', stroke: '#f87171' }
  return { fill: '#1e293b', stroke: '#475569' }
}

function BrakeDisc({ cx, cy, sel, hov }: { cx: number; cy: number; sel: boolean; hov: boolean }) {
  const col = sel ? '#f59e0b' : hov ? '#f87171' : '#64748b'
  const bg  = sel ? '#78350f' : hov ? '#450a0a' : '#0d1117'
  return (
    <g>
      <circle cx={cx} cy={cy} r="14" fill={bg} stroke={col} strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="6"  fill={bg} stroke={col} strokeWidth="1.5" />
      {[0,45,90,135,180,225,270,315].map(deg => {
        const r = deg * Math.PI / 180
        return <line key={deg} x1={cx+Math.cos(r)*7} y1={cy+Math.sin(r)*7}
                               x2={cx+Math.cos(r)*13} y2={cy+Math.sin(r)*13}
                               stroke={col} strokeWidth="1.2" />
      })}
    </g>
  )
}

function EngineIcon({ sel, hov }: { sel: boolean; hov: boolean }) {
  const col = sel ? '#f59e0b' : hov ? '#f87171' : '#64748b'
  const bg  = sel ? '#78350f' : hov ? '#450a0a' : '#0d1117'
  const cx = 693; const cy = 210
  return (
    <g>
      <rect x={cx-22} y={cy-13} width="44" height="26" rx="3" fill={bg} stroke={col} strokeWidth="1.8" />
      {[-12,-4,4,12].map(ox => (
        <rect key={ox} x={cx+ox-3} y={cy-21} width="6" height="10" rx="2" fill={bg} stroke={col} strokeWidth="1.3" />
      ))}
      <rect x={cx+18} y={cy-4} width="9" height="4" rx="2" fill={bg} stroke={col} strokeWidth="1" />
      {[[-16,-7],[16,-7],[-16,7],[16,7]].map(([ox,oy],i) => (
        <circle key={i} cx={cx+ox} cy={cy+oy} r="1.8" fill={col} opacity="0.7" />
      ))}
    </g>
  )
}

export default function BusDiagram({ selected, onSelect }: Props) {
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
      <p className="diagram-hint">Toca una llanta, disco de freno o el motor para ver su información</p>
      <div className="diagram-legend">
        <span className="legend-item"><span className="legend-dot legend-tire"  />Llantas</span>
        <span className="legend-item"><span className="legend-dot legend-brake" />Frenos</span>
        <span className="legend-item"><span className="legend-dot legend-engine"/>Motor</span>
      </div>

      {/* ─────────────────────────────────────────────────
          SVG principal — Bus estilo Cootranszipa
          Perfil lateral: Frente = IZQUIERDA
          viewBox: 0 0 780 560
         ───────────────────────────────────────────────── */}
      <svg viewBox="0 0 780 560" xmlns="http://www.w3.org/2000/svg"
           className="bus-svg" aria-label="Diagrama interactivo de bus">

        {/* ══════════════════════════════════════
            1.  SILUETA GENERAL — sombra base
            ══════════════════════════════════════ */}
        <path d="
          M 148,346 L 86,346 Q 62,346 60,322
          L 58,200 Q 56,130 75,105
          Q 88,87 118,80
          L 650,80 Q 690,80 706,92
          Q 718,104 720,130
          L 722,310 Q 722,346 694,346
          L 148,346 Z
        " fill="#0a0a0a" opacity="0.35" transform="translate(4,6)" />

        {/* ══════════════════════════════════════
            2.  CUERPO BLANCO — parte superior
            ══════════════════════════════════════ */}
        {/* Rectángulo blanco principal (cuerpo lateral) */}
        <rect x="138" y="80" width="526" height="142" fill={C.white} />

        {/* ══════════════════════════════════════
            3.  CUERPO ROJO — parte inferior
            ══════════════════════════════════════ */}
        <rect x="138" y="222" width="526" height="118" fill={C.red} />

        {/* ══════════════════════════════════════
            4.  TECHO — franja gris claro + rack
            ══════════════════════════════════════ */}
        {/* Base del techo */}
        <rect x="128" y="62" width="542" height="22" rx="8" fill={C.whiteDeep} stroke={C.chromeDark} strokeWidth="1" />
        {/* Rack de equipaje */}
        <rect x="155" y="55" width="492" height="10" rx="4" fill={C.chromeDark} stroke="#999" strokeWidth="0.8" />
        {/* Soportes del rack */}
        {[175,235,295,355,415,475,535,595,625].map((x,i) => (
          <line key={i} x1={x} y1="55" x2={x} y2="64" stroke="#999" strokeWidth="2" strokeLinecap="round" />
        ))}

        {/* ══════════════════════════════════════
            5.  FRANJA CROMADA divisoria blanco/rojo
            ══════════════════════════════════════ */}
        <rect x="138" y="216" width="526" height="8" fill={C.chrome} />
        {/* Doble línea de detalle */}
        <rect x="138" y="215" width="526" height="1.5" fill="#FAFAFA" opacity="0.8" />
        <rect x="138" y="223" width="526" height="1.5" fill={C.redDark} opacity="0.5" />

        {/* ══════════════════════════════════════
            6.  VENTANAS LATERALES — 6 unidades
            ══════════════════════════════════════ */}
        {/* Marcos de ventana */}
        {[140, 212, 297, 382, 452, 532].map((x, i) => {
          const w = i === 0 ? 62 : 68
          return (
            <g key={i}>
              {/* Marco exterior */}
              <rect x={x} y="87" width={w} height="119" rx="7" fill={C.chromeDark} />
              {/* Cristal */}
              <rect x={x+3} y="90" width={w-6} height="113" rx="5"
                fill={C.glass} stroke={C.glassEdge} strokeWidth="1.2" opacity="0.92" />
              {/* Reflejo sutil */}
              <rect x={x+7} y="93" width="12" height="107" rx="3" fill="white" opacity="0.08" />
            </g>
          )
        })}

        {/* ══════════════════════════════════════
            7.  NARIZ DELANTERA — forma redondeada
            ══════════════════════════════════════ */}
        {/* Masa roja de la nariz */}
        <path d="
          M 138,80
          Q 110,80 92,96
          Q 72,115 66,145
          L 62,220
          Q 60,270 63,300
          L 65,330
          Q 68,342 80,344
          L 138,344
          Z
        " fill={C.red} />

        {/* Parabrisas panorámico */}
        <path d="
          M 135,88
          Q 108,88 90,106
          Q 75,122 70,150
          L 68,218
          L 135,218
          Z
        " fill={C.glass} stroke={C.glassEdge} strokeWidth="2" opacity="0.9" />
        {/* Reflejo parabrisas */}
        <path d="M 105,95 Q 88,108 80,140 L 80,175 Q 90,138 106,118 Z" fill="white" opacity="0.14" />
        {/* Goma del parabrisas */}
        <path d="
          M 135,88 Q 108,88 90,106 Q 75,122 70,150 L 68,218 L 72,218 L 74,150
          Q 79,124 94,109 Q 112,92 136,92 Z
        " fill="#333" opacity="0.4" />
        {/* Limpiaparabrisas */}
        <line x1="72" y1="222" x2="130" y2="232" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="72" y1="224" x2="93"  y2="222" stroke="#777" strokeWidth="1" strokeLinecap="round" />

        {/* ── Franja roja inclinada sobre nariz (logos de marca) ── */}
        {/* Luz indicadora lateral delantera */}
        <rect x="136" y="90" width="6" height="18" rx="3" fill="#FDE68A" opacity="0.9" />

        {/* Parrilla / toma de aire delantera */}
        <path d="M 67,245 Q 65,275 67,305 L 78,305 L 78,245 Z" fill={C.redDark} opacity="0.6" />
        {[250,260,270,280,290,300].map((y,i) => (
          <line key={i} x1="67" y1={y} x2="78" y2={y} stroke={C.chrome} strokeWidth="0.8" opacity="0.5" />
        ))}

        {/* Faros delanteros — conjunto integrado */}
        <rect x="65" y="307" width="62" height="15" rx="5" fill="#FDE68A" stroke="#FCD34D" strokeWidth="1.2" opacity="0.95" />
        <rect x="65" y="323" width="62" height="10" rx="4" fill="#FCA5A5" opacity="0.8" />
        {/* Separador de faros */}
        <line x1="90" y1="307" x2="90" y2="322" stroke={C.red} strokeWidth="1" opacity="0.5" />

        {/* Parachoques delantero cromado */}
        <path d="
          M 138,338
          L 78,338
          Q 62,338 60,325
          L 59,315
          Q 60,348 78,350
          L 138,350
          Z
        " fill={C.chrome} stroke={C.chromeDark} strokeWidth="1" />

        {/* ══════════════════════════════════════
            8.  PARTE TRASERA
            ══════════════════════════════════════ */}
        {/* Cara trasera blanca (arriba) */}
        <path d="
          M 664,80
          Q 696,80 712,96
          Q 724,112 726,145
          L 728,218
          L 664,218
          Z
        " fill={C.white} />
        {/* Cara trasera roja (abajo) */}
        <path d="
          M 664,222
          L 728,222
          L 729,290
          Q 728,330 710,340
          Q 694,346 672,344
          L 664,344
          Z
        " fill={C.red} />
        <rect x="664" y="215" width="66" height="8" fill={C.chrome} />

        {/* Luneta trasera */}
        <path d="
          M 666,90
          Q 692,88 710,104
          Q 722,118 724,148
          L 724,210
          L 666,210
          Z
        " fill={C.glass} stroke={C.glassEdge} strokeWidth="1.8" opacity="0.88" />
        <path d="M 690,95 Q 708,105 718,130 L 720,175 L 716,175 Q 714,135 705,112 Q 696,98 688,95 Z"
          fill="white" opacity="0.1" />

        {/* Luces traseras — bloque rojo */}
        <rect x="717" y="115" width="12" height="50" rx="4" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.2" />
        <rect x="717" y="120" width="12" height="22" rx="3" fill="#FCA5A5" opacity="0.9" />
        {/* Luz de reversa */}
        <rect x="717" y="168" width="12" height="14" rx="3" fill="#FAFAFA" opacity="0.7" />

        {/* Rejilla de ventilación trasera (motor) */}
        <rect x="668" y="240" width="52" height="85" rx="3" fill={C.redDark} stroke={C.redMid} strokeWidth="0.8" />
        {[248,257,266,275,284,293,302,311,318].map((y,i) => (
          <line key={i} x1="671" y1={y} x2="717" y2={y} stroke={C.redMid} strokeWidth="1.5" opacity="0.5" />
        ))}

        {/* Parachoques trasero cromado */}
        <path d="
          M 664,340
          L 714,340
          Q 730,338 732,325
          L 733,315
          Q 732,352 712,352
          L 664,352
          Z
        " fill={C.chrome} stroke={C.chromeDark} strokeWidth="1" />

        {/* Luz indicadora trasera lateral */}
        <rect x="660" y="90" width="6" height="18" rx="3" fill="#EF4444" opacity="0.9" />

        {/* ══════════════════════════════════════
            9.  PUERTA DE EMBARQUE
            ══════════════════════════════════════ */}
        {/* Columnas de puerta */}
        <rect x="208" y="88" width="5" height="134" rx="2" fill={C.redDark} opacity="0.7" />
        <rect x="292" y="88" width="5" height="134" rx="2" fill={C.redDark} opacity="0.7" />
        {/* Escalón */}
        <rect x="210" y="220" width="86" height="5" rx="2" fill={C.chrome} opacity="0.6" />
        {/* Manija */}
        <rect x="286" y="140" width="4" height="30" rx="2" fill={C.chrome} opacity="0.8" />

        {/* ══════════════════════════════════════
            10. BRANDING "Cootranszipa"
            ══════════════════════════════════════ */}
        <text x="452" y="176" textAnchor="middle" fontSize="22" fontWeight="900"
          fontFamily="'Arial Black', 'Impact', sans-serif"
          fill={C.red} letterSpacing="-0.5" opacity="0.92">Cootranszipa</text>
        <rect x="340" y="181" width="224" height="2.5" rx="1" fill={C.red} opacity="0.35" />

        {/* Número de placa / referencia lateral */}
        <text x="155" y="180" fontSize="9" fontWeight="700" fill="#888" fontFamily="sans-serif" opacity="0.9">SILA</text>

        {/* Número de ruta */}
        <rect x="672" y="300" width="40" height="22" rx="4" fill={C.black} stroke={C.chrome} strokeWidth="1" />
        <text x="692" y="316" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.white} fontFamily="sans-serif">158</text>

        {/* ══════════════════════════════════════
            11. FALDÓN INFERIOR + CHASIS
            ══════════════════════════════════════ */}
        <rect x="62" y="342" width="664" height="6" rx="2" fill={C.chrome} opacity="0.8" />
        <rect x="88" y="347" width="600" height="20" rx="5" fill={C.black} stroke="#1a1a1a" strokeWidth="1" />

        {/* ── Ejes ── */}
        <line x1="182" y1="366" x2="182" y2="390" stroke={C.axle} strokeWidth="7" strokeLinecap="round" />
        <line x1="592" y1="366" x2="592" y2="390" stroke={C.axle} strokeWidth="7" strokeLinecap="round" />
        <line x1="156" y1="366" x2="208" y2="366" stroke="#1a2535" strokeWidth="5" />
        <line x1="566" y1="366" x2="618" y2="366" stroke="#1a2535" strokeWidth="5" />

        {/* ══════════════════════════════════════
            12. ZONAS INTERACTIVAS
            ══════════════════════════════════════ */}

        {/* ── Llantas ── */}
        {tires.map(({ id, cx, cy, label }) => {
          const { fill, stroke } = zoneColors(id, selected, hovered)
          const isSel = id === selected
          const isHov = id === hovered
          return (
            <g key={id} aria-label={label} {...zone(id)}>
              {(isSel || isHov) &&
                <circle cx={cx} cy={cy} r="34" fill={isSel ? '#f59e0b' : '#ef4444'} opacity="0.12" />}
              {/* Neumático */}
              <circle cx={cx} cy={cy} r="27" fill={fill} stroke={stroke} strokeWidth="5.5" />
              {/* Aro */}
              <circle cx={cx} cy={cy} r="14" fill="#111" stroke="#374151" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="5" fill="#374151" />
              {[0,60,120,180,240,300].map(deg => {
                const rad = deg * Math.PI / 180
                return <circle key={deg} cx={cx+Math.cos(rad)*9} cy={cy+Math.sin(rad)*9} r="2" fill="#6b7280" />
              })}
              {isSel && <circle cx={cx} cy={cy-39} r="5" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
              <text x={cx} y={cy+42} textAnchor="middle" fontSize="8.5"
                fill={isSel ? '#fbbf24' : '#9ca3af'} fontFamily="sans-serif"
                fontWeight={isSel ? 'bold' : 'normal'}>{label}</text>
            </g>
          )
        })}

        {/* ── Discos de freno ── */}
        {brakeZones.map(({ id, cx, cy, label }) => {
          const isSel = id === selected
          const isHov = id === hovered
          return (
            <g key={id} aria-label={label} {...zone(id)}>
              {(isSel || isHov) &&
                <circle cx={cx} cy={cy} r="20" fill={isSel ? '#f59e0b' : '#ef4444'} opacity="0.12" />}
              <BrakeDisc cx={cx} cy={cy} sel={isSel} hov={isHov} />
              {isSel && <circle cx={cx} cy={cy-24} r="4" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
              <text x={cx} y={cy+24} textAnchor="middle" fontSize="8"
                fill={isSel ? '#fbbf24' : '#9ca3af'} fontFamily="sans-serif"
                fontWeight={isSel ? 'bold' : 'normal'}>{label}</text>
            </g>
          )
        })}

        {/* ── Motor (compartimiento trasero) ── */}
        {(() => {
          const id = 'engine'
          const isSel = id === selected
          const isHov = id === hovered
          return (
            <g aria-label="Motor" {...zone(id)}>
              {(isSel || isHov) &&
                <rect x="658" y="232" width="68" height="100" rx="4"
                  fill={isSel ? '#f59e0b' : '#ef4444'} opacity="0.1" />}
              {/* Highlight sobre las rejillas */}
              {[248,257,266,275,284,293,302,311,318].map((y,i) => (
                <line key={i} x1="671" y1={y} x2="717" y2={y}
                  stroke={isSel ? '#fbbf24' : isHov ? '#fca5a5' : C.redMid}
                  strokeWidth={isSel || isHov ? 2 : 1.5} opacity={isSel || isHov ? 0.9 : 0.5} />
              ))}
              <EngineIcon sel={isSel} hov={isHov} />
              {isSel && <circle cx={693} cy={230} r="5" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" />}
              <text x="693" y="348" textAnchor="middle" fontSize="8.5"
                fill={isSel ? '#fbbf24' : '#9ca3af'} fontFamily="sans-serif"
                fontWeight={isSel ? 'bold' : 'normal'}>Motor</text>
            </g>
          )
        })()}

        {/* ── Dirección de marcha ── */}
        <text x="390" y="548" textAnchor="middle" fontSize="10" fill="#374151" fontFamily="sans-serif">
          ← Frente del vehículo
        </text>
      </svg>
    </div>
  )
}
