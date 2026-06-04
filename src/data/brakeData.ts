import type { ComponentInfo } from './types'

export const brakeData: Record<string, ComponentInfo> = {
  brakes_front: {
    id: 'brakes_front',
    name: 'Frenos Delanteros',
    position: 'Eje delantero — frenos de disco con ABS',
    category: 'brake',
    description:
      'Los frenos delanteros son los de mayor capacidad de frenado (60–70 % de la desaceleración total). Utilizan discos ventilados con calibres flotantes y están asistidos por el sistema ABS para evitar el bloqueo de ruedas.',
    checks: [
      {
        label: 'Pedal de freno',
        ok: 'Firme, resistencia uniforme desde el primer tercio del recorrido',
        warning: 'Pedal más blando de lo habitual pero con respuesta',
        critical: 'Pedal esponjoso, llega al piso o sin resistencia — DETENER operación',
      },
      {
        label: 'Distancia de frenado (prueba a baja velocidad)',
        ok: 'Frena suave y en línea recta sin derivas',
        warning: 'Leve jalón hacia un lado al frenar',
        critical: 'Jalón pronunciado, vibración intensa o frenado asimétrico',
      },
      {
        label: 'Nivel de líquido de frenos',
        ok: 'Entre marcas MIN y MAX del depósito',
        warning: 'Cerca del nivel mínimo',
        critical: 'Por debajo del mínimo o depósito vacío',
      },
      {
        label: 'Ruido al frenar',
        ok: 'Silencioso',
        warning: 'Leve chirrido al inicio del uso (normal en frío)',
        critical: 'Chirrido metálico persistente, rechinado o golpeteo al frenar',
      },
      {
        label: 'Luz indicadora ABS',
        ok: 'Se apaga segundos después de encender el vehículo',
        warning: 'Parpadea intermitentemente en ruta',
        critical: 'Permanece encendida durante el recorrido — sistema ABS inactivo',
      },
    ],
    anomalies: [
      'Pedal esponjoso: aire en el sistema hidráulico o fuga de líquido',
      'Jalón al frenar: pastilla desgastada asimétricamente o calibre atascado',
      'Chirrido metálico constante: pastillas llegaron al indicador de desgaste',
      'Vibración en el volante al frenar: disco deformado (runout excesivo)',
      'Olor a quemado tras frenadas: calibre que no libera o sobreuso en pendiente',
      'Luz ABS encendida: sensor de rueda sucio, dañado o circuito abierto',
    ],
    tips: [
      'En pendientes prolongadas, usar freno motor — no mantener el pie en el freno',
      'Verificar el nivel de líquido en cada inspección pre-servicio',
      'Si el pedal cambia de comportamiento en ruta, reportar de inmediato y no continuar si es crítico',
      'El ABS puede producir pulsación en el pedal durante frenadas de emergencia — es normal',
    ],
  },

  brakes_rear: {
    id: 'brakes_rear',
    name: 'Frenos Traseros + Freno de Parqueo',
    position: 'Eje trasero — frenos de tambor / freno de estacionamiento',
    category: 'brake',
    description:
      'Los frenos traseros trabajan en conjunto con los delanteros para distribuir el esfuerzo de frenado. En buses de servicio público suelen ser de tambor. El freno de estacionamiento (o de parqueo) actúa mecánicamente sobre el eje trasero y debe aplicarse siempre al detener el vehículo.',
    checks: [
      {
        label: 'Freno de estacionamiento',
        ok: 'Mantiene el vehículo estático en pendiente con 1–3 clic del palancal',
        warning: 'Requiere más clic de lo habitual para sostener el vehículo',
        critical: 'No retiene el vehículo en pendiente — no operar hasta reparar',
      },
      {
        label: 'Temperatura del tambor (post-ruta)',
        ok: 'Tibio, temperatura similar entre lado izquierdo y derecho',
        warning: 'Caliente pero tolerable al acercarse (sin tocar)',
        critical: 'Quema a distancia, humo o olor a quemado en el eje trasero',
      },
      {
        label: 'Ruido trasero al frenar',
        ok: 'Silencioso',
        warning: 'Leve arrastre o roce suave',
        critical: 'Golpeteo, raspado metálico o arrastre constante aunque no frene',
      },
      {
        label: 'Ajuste de freno trasero',
        ok: 'Recorrido del pedal uniforme delante y atrás',
        warning: 'Freno trasero entra tarde respecto al delantero',
        critical: 'Sin respuesta del freno trasero — desbalance total del sistema',
      },
    ],
    anomalies: [
      'Tambor caliente en reposo: zapata que no retrocede (resorte roto o cilindro trancado)',
      'Olor a quemado en eje trasero: freno de parqueo no liberado completamente',
      'Arrastre constante en marcha: zapata mal ajustada o tambor deformado por calor',
      'Freno de parqueo cede en pendiente: cable estirado o zapatas desgastadas',
      'Chirrido agudo solo en traseros: zapatas llegaron al límite de desgaste',
    ],
    tips: [
      'Aplicar el freno de parqueo SIEMPRE al detener el vehículo, en cualquier superficie',
      'En pendientes fuertes, combinar freno de parqueo con calzas si el vehículo estará estacionado',
      'Si detecta olor a quemado en el eje trasero al llegar a terminal, reportar antes de la siguiente salida',
      'Nunca circular con el freno de parqueo parcialmente aplicado — daña las zapatas y el tambor',
    ],
  },
}
