import type { ComponentInfo } from './types'

export const tireData: Record<string, ComponentInfo> = {
  front_left: {
    id: 'front_left',
    category: 'tire',
    name: 'Llanta Delantera Izquierda',
    position: 'Eje delantero — lado conductor',
    description:
      'Responsable de la dirección del vehículo. Es la más expuesta a impactos y desgaste irregular por el esfuerzo de giro.',
    checks: [
      {
        label: 'Presión (PSI)',
        ok: '100–110 PSI (verificar especificación del fabricante)',
        warning: '90–99 PSI o 111–120 PSI',
        critical: 'Por debajo de 90 PSI o encima de 120 PSI',
      },
      {
        label: 'Profundidad del labrado',
        ok: '≥ 3 mm en toda la superficie',
        warning: '2–3 mm',
        critical: '< 2 mm — indicadores de desgaste a nivel de la superficie',
      },
      {
        label: 'Estado visual exterior',
        ok: 'Sin cortes, grietas, bultos ni objetos incrustados',
        warning: 'Grietas superficiales menores o leve desgaste asimétrico',
        critical: 'Bultos, cortes profundos, desgaste en bordes o cables expuestos',
      },
      {
        label: 'Temperatura al tacto (post-ruta)',
        ok: 'Tibia — calor uniforme',
        warning: 'Caliente pero soportable',
        critical: 'Quema al tacto o calor localizado en un sector',
      },
    ],
    anomalies: [
      'Desgaste en centro: presión excesiva',
      'Desgaste en bordes: presión insuficiente',
      'Desgaste en un solo lado: problemas de alineación o geometría',
      'Desgaste en parches: frenado brusco frecuente o bloqueo de frenos',
      'Bulto lateral: impacto interno (golpe de bordillo, hoyo)',
      'Vibración en el volante: desbalanceo o deformación',
    ],
    tips: [
      'Verificar presión en frío, antes de iniciar el servicio',
      'Rotar llantas cada 10.000–15.000 km según plan de mantenimiento',
      'Reportar cualquier vibración inusual en el volante de inmediato',
    ],
  },
  front_right: {
    id: 'front_right',
    category: 'tire',
    name: 'Llanta Delantera Derecha',
    position: 'Eje delantero — lado pasajeros',
    description:
      'Comparte los esfuerzos de dirección con la delantera izquierda. Más expuesta a bordillos y cunetas en maniobras de acercamiento a paraderos.',
    checks: [
      {
        label: 'Presión (PSI)',
        ok: '100–110 PSI',
        warning: '90–99 PSI o 111–120 PSI',
        critical: 'Por debajo de 90 PSI o encima de 120 PSI',
      },
      {
        label: 'Profundidad del labrado',
        ok: '≥ 3 mm',
        warning: '2–3 mm',
        critical: '< 2 mm',
      },
      {
        label: 'Estado visual exterior',
        ok: 'Sin daños visibles',
        warning: 'Grietas superficiales menores',
        critical: 'Cortes profundos, bultos o cables expuestos',
      },
      {
        label: 'Daño por bordillo',
        ok: 'Sin rozaduras ni cortes en el flanco',
        warning: 'Rozadura leve en el flanco',
        critical: 'Corte en flanco o deformación visible',
      },
    ],
    anomalies: [
      'Cortes en el flanco: roce con bordillos en maniobras de parada',
      'Desgaste interno: ángulo de caída (camber) fuera de especificación',
      'Pérdida de presión lenta: válvula dañada u objeto incrustado',
      'Ruido de zumbido: desequilibrio o desalineación',
    ],
    tips: [
      'En paraderos, maniobrar con cuidado para evitar roce con bordillo',
      'Inspeccionar el flanco después de maniobras ajustadas',
      'Verificar presión junto con la delantera izquierda siempre en par',
    ],
  },
  rear_left: {
    id: 'rear_left',
    category: 'tire',
    name: 'Llanta Trasera Izquierda (Exterior)',
    position: 'Eje trasero — exterior lado conductor',
    description:
      'En buses con eje doble trasero, es la llanta exterior. Soporta la mayor parte del peso de la carga y pasajeros.',
    checks: [
      {
        label: 'Presión (PSI)',
        ok: '110–120 PSI (mayor carga)',
        warning: '100–109 PSI o 121–130 PSI',
        critical: '< 100 PSI o > 130 PSI',
      },
      {
        label: 'Profundidad del labrado',
        ok: '≥ 3 mm',
        warning: '2–3 mm',
        critical: '< 2 mm',
      },
      {
        label: 'Temperatura (eje trasero)',
        ok: 'Uniforme con la llanta gemela interna',
        warning: 'Diferencia de temperatura leve',
        critical: 'Una llanta significativamente más caliente que la otra',
      },
      {
        label: 'Separación entre gemelas',
        ok: 'Espacio libre visible, sin objetos atrapados',
        warning: 'Objetos pequeños entre llantas',
        critical: 'Contacto entre llantas gemelas',
      },
    ],
    anomalies: [
      'Desgaste acelerado: sobrecarga o presión baja crónica',
      'Contacto entre gemelas: puede causar acumulación de calor y falla',
      'Temperatura diferencial: una llanta cargando más que la otra',
      'Objetos atrapados entre gemelas: daño progresivo al flanco',
    ],
    tips: [
      'Revisar el espacio entre llantas gemelas en cada inspección pre-servicio',
      'Las llantas traseras soportan mayor peso — verificar presión diariamente',
      'Reportar si una gemela se siente más dura o más blanda que la otra',
    ],
  },
  rear_right: {
    id: 'rear_right',
    category: 'tire',
    name: 'Llanta Trasera Derecha (Exterior)',
    position: 'Eje trasero — exterior lado pasajeros',
    description:
      'Llanta exterior del eje trasero derecho. Al igual que su par, soporta alta carga y trabaja en conjunto con la llanta gemela interna.',
    checks: [
      {
        label: 'Presión (PSI)',
        ok: '110–120 PSI',
        warning: '100–109 PSI o 121–130 PSI',
        critical: '< 100 PSI o > 130 PSI',
      },
      {
        label: 'Profundidad del labrado',
        ok: '≥ 3 mm',
        warning: '2–3 mm',
        critical: '< 2 mm',
      },
      {
        label: 'Estado del flanco',
        ok: 'Sin grietas ni deformaciones',
        warning: 'Grietas superficiales por envejecimiento',
        critical: 'Grietas profundas o bultos en el flanco',
      },
      {
        label: 'Separación entre gemelas',
        ok: 'Espacio libre, sin piedras ni objetos',
        warning: 'Objetos pequeños detectados',
        critical: 'Contacto entre llantas',
      },
    ],
    anomalies: [
      'Grietas en flanco: envejecimiento del caucho o exposición a químicos',
      'Pérdida de presión bilateral trasera: sobrecarga sostenida',
      'Desgaste exterior mayor que interior: desalineación del eje trasero',
      'Ruido sordo en curvas: rodamiento o llanta dañada',
    ],
    tips: [
      'Limpiar entre gemelas con una herramienta apropiada, nunca con la mano',
      'Revisar edad de la llanta: máximo 6 años de uso independiente del desgaste',
      'Comparar siempre con la llanta del lado contrario en la inspección',
    ],
  },
}
