import type { ComponentInfo } from './types'

export const lightsData: Record<string, ComponentInfo> = {
  lights_front_left: {
    id: 'lights_front_left',
    name: 'Faro Delantero Izquierdo',
    position: 'Frente — conjunto óptico lado conductor',
    category: 'lights',
    description:
      'Conjunto óptico delantero del lado del conductor. Integra luz de carretera (alta), luz de cruce (baja), luz de posición y direccional delantera. Es el sistema principal de visibilidad nocturna y de señalización hacia otros conductores.',
    checks: [
      {
        label: 'Luz de carretera (alta)',
        ok: 'Enciende al activar la palanca — haz potente, blanco-azulado uniforme',
        warning: 'Luz tenue o parpadeo intermitente',
        critical: 'No enciende — falla de bombillo, fusible o relé',
      },
      {
        label: 'Luz de cruce (baja)',
        ok: 'Proyección asimétrica hacia abajo-derecha, sin deslumbrar vehículos en sentido contrario',
        warning: 'Haz desviado levemente o lente amarillento que reduce intensidad',
        critical: 'No enciende, o proyección hacia arriba (deslumbra) — sanción de tránsito',
      },
      {
        label: 'Luz de posición',
        ok: 'Ámbar/blanca tenue visible al poner llaves en ON',
        warning: 'Parpadeo o muy tenue',
        critical: 'Apagada — incumple normativa de circulación nocturna',
      },
      {
        label: 'Direccional delantera izquierda',
        ok: 'Parpadeo ámbar rítmico 60–120 veces/min',
        warning: 'Parpadeo muy rápido (bombillo fundido en otro punto del circuito)',
        critical: 'No funciona — infracción de tránsito y riesgo de colisión',
      },
      {
        label: 'Estado del lente / vidrio',
        ok: 'Transparente, sin grietas, sin humedad interior',
        warning: 'Leve opacidad o rayones que reducen intensidad',
        critical: 'Lente roto o con agua acumulada adentro — corto eléctrico inminente',
      },
    ],
    anomalies: [
      'Bombillo fundido: apagado repentino — reemplazar el mismo día',
      'Humedad interior: sello del conjunto dañado → oxidación del reflector',
      'Haz apuntando hacia arriba: faro desalineado → deslumbra en sentido contrario',
      'Parpadeo rápido del direccional: otro bombillo del circuito está fundido',
      'Lente opaco/amarillento: envejecimiento del policarbonato → pulir o sustituir',
      'Luz parpadeante en ruta: conexión suelta en el socket o masa floja',
    ],
    tips: [
      'Revisar TODAS las posiciones (alta, baja, posición, direccional) antes de iniciar servicio',
      'Llevar bombillos H4/H7 y fusibles del calibre exacto indicado en el manual del vehículo',
      'En lluvia o niebla encender luz de cruce aunque sea de día',
      'Nunca circular de noche con un solo faro — riesgo de accidente y sanción',
      'Verificar alineación de faros cada 20 000 km o tras cualquier impacto frontal',
    ],
  },

  lights_front_right: {
    id: 'lights_front_right',
    name: 'Faro Delantero Derecho',
    position: 'Frente — conjunto óptico lado pasajeros',
    category: 'lights',
    description:
      'Conjunto óptico delantero del lado de los pasajeros. Trabaja en par con el faro izquierdo para iluminación binocular. El lado derecho es más propenso a impactos de piedras desde la cuneta, por lo que requiere inspección frecuente del lente.',
    checks: [
      {
        label: 'Luz de carretera (alta)',
        ok: 'Enciende — intensidad uniforme con el faro izquierdo',
        warning: 'Diferencia visible de potencia respecto al lado contrario',
        critical: 'No enciende',
      },
      {
        label: 'Luz de cruce (baja)',
        ok: 'Proyección asimétrica hacia el lado derecho de la vía',
        warning: 'Proyección centrada (no asimétrica)',
        critical: 'No enciende o apunta hacia arriba',
      },
      {
        label: 'Luz de posición',
        ok: 'Tenue visible al encender',
        warning: 'Parpadeo',
        critical: 'Apagada',
      },
      {
        label: 'Direccional delantera derecha',
        ok: 'Parpadeo ámbar 60–120 veces/min, sincronizado con la trasera derecha',
        warning: 'Parpadeo asincronizado o irregular',
        critical: 'No funciona',
      },
      {
        label: 'Estado del lente',
        ok: 'Transparente y sin daños',
        warning: 'Leve opacidad',
        critical: 'Roto o con agua acumulada',
      },
    ],
    anomalies: [
      'Lente agrietado: lado derecho más expuesto a impactos de cuneta y piedras',
      'Humedad en el compartimiento: el sellado del lado derecho deteriora antes',
      'Asimetría de intensidad: lente opaco derecho vs lente limpio izquierdo',
      'Direccional desincronizada: falla del bombillo trasero del mismo circuito',
    ],
    tips: [
      'Comparar visualmente la intensidad de ambos faros viendo el bus de frente',
      'El lente derecho es más vulnerable — revisión física en cada vuelta al vehículo',
      'Reportar asimetría de iluminación antes de la primera ruta nocturna del turno',
      'El vehículo no puede operar de noche con un faro inoperante — sanción e inseguridad',
    ],
  },

  lights_rear_left: {
    id: 'lights_rear_left',
    name: 'Conjunto Óptico Trasero Izquierdo',
    position: 'Parte trasera — luces lado conductor',
    category: 'lights',
    description:
      'Bloque de luces traseras del lado izquierdo (conductor). Integra luz de cola/posición, luz de freno (stop), luz de viraje trasera y luz de reversa. Es crítico para la seguridad de los vehículos que siguen al bus, especialmente en frenadas de emergencia.',
    checks: [
      {
        label: 'Luz de freno (STOP)',
        ok: 'Se activa al pisar el freno — verificar con ayuda de otra persona',
        warning: 'Intensidad baja o parpadeo al frenar',
        critical: 'No enciende al frenar — alto riesgo de alcance trasero',
      },
      {
        label: 'Luz de cola / posición',
        ok: 'Enciende al activar cualquier posición de luces',
        warning: 'Tenue o con parpadeo',
        critical: 'Apagada — vehículo invisible por detrás en la noche',
      },
      {
        label: 'Luz de reversa',
        ok: 'Luz blanca se activa al meter reversa',
        warning: 'Tenue',
        critical: 'No enciende — peligro en maniobras de retroceso',
      },
      {
        label: 'Direccional trasera izquierda',
        ok: 'Parpadeo ámbar rítmico, sincronizado con la delantera izquierda',
        warning: 'Parpadeo más rápido que la delantera (bombillo fundido)',
        critical: 'No funciona',
      },
      {
        label: 'Estado del lente rojo',
        ok: 'Rojo brillante, sin grietas ni decoloración',
        warning: 'Leve decoloración a rosado claro',
        critical: 'Lente roto — luz blanca visible desde atrás (sanción de tránsito)',
      },
    ],
    anomalies: [
      'Stop inoperante: filamento de freno fundido en el bombillo de doble filamento',
      'Lente roto: expone luz blanca → infracción + confusión a conductores traseros',
      'Todas las luces del bloque fallando juntas: masa (tierra) floja o fusible',
      'Cola operativa pero stop no: falla específica del filamento de freno',
      'Humedad en el bloque: oxidación del socket → falla intermitente',
    ],
    tips: [
      'Verificar stop y cola con ayuda — uno opera el pedal, el otro observa desde atrás',
      'Rodear el vehículo al llegar a terminal para inspeccionar ópticos traseros',
      'Un lente roto debe reemplazarse el mismo día — la luz blanca es infracción',
      'Si TODAS las luces del bloque fallan juntas → revisar fusible y conexión de masa primero',
    ],
  },

  lights_rear_right: {
    id: 'lights_rear_right',
    name: 'Conjunto Óptico Trasero Derecho',
    position: 'Parte trasera — luces lado pasajeros',
    category: 'lights',
    description:
      'Bloque de luces traseras del lado derecho (pasajeros). Trabaja simétricamente con el bloque izquierdo. Especialmente importante para giros a la derecha y maniobras de acercamiento a paraderos y cunetas.',
    checks: [
      {
        label: 'Luz de freno (STOP)',
        ok: 'Se activa al pisar el freno',
        warning: 'Intensidad baja o parpadeo',
        critical: 'No enciende — alto riesgo de alcance trasero',
      },
      {
        label: 'Luz de cola / posición',
        ok: 'Enciende con luces activadas',
        warning: 'Tenue o con parpadeo',
        critical: 'Apagada',
      },
      {
        label: 'Luz de reversa',
        ok: 'Luz blanca al enganchar reversa',
        warning: 'Tenue',
        critical: 'No enciende',
      },
      {
        label: 'Direccional trasera derecha',
        ok: 'Parpadeo ámbar sincronizado con la delantera derecha',
        warning: 'Asincronía o parpadeo irregular',
        critical: 'No funciona',
      },
      {
        label: 'Estado del lente',
        ok: 'Rojo brillante, sin daños',
        warning: 'Leve decoloración',
        critical: 'Roto o fracturado',
      },
    ],
    anomalies: [
      'Solo un lado trasero falla: problema de tierra diferencial entre bloques',
      'Parpadeo rápido en las 4 esquinas: bombillo fundido en alguno de los 4 puntos del circuito',
      'Stop activo sin pisar el freno: cortocircuito en el interruptor del pedal',
      'Lente roto en lado pasajeros: más expuesto en acercamientos a cuneta y paraderos',
    ],
    tips: [
      'Los lentes agrietados por impacto térmico (sol + lluvia) son comunes en verano — revisión frecuente',
      'Si falla un bloque trasero entero, no continuar ruta nocturna sin reparación',
      'Kit recomendado a bordo: 2 bombillos de doble filamento trasero + 2 ámbar direccional',
      'Reportar cualquier cambio de color en los lentes traseros (de rojo a rosado)',
    ],
  },
}
