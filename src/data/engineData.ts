import type { ComponentInfo } from './types'

export const engineData: Record<string, ComponentInfo> = {
  engine: {
    id: 'engine',
    name: 'Motor Diésel',
    position: 'Compartimiento trasero — motor longitudinal',
    category: 'engine',
    description:
      'Motor diésel de 4 o 6 cilindros en línea, generalmente turboalimentado. Ubicado en el compartimiento trasero del bus. Es el corazón del vehículo: su correcto funcionamiento depende del mantenimiento del sistema de refrigeración, lubricación, combustible y admisión de aire.',
    checks: [
      {
        label: 'Nivel de aceite del motor',
        ok: 'Entre marcas MIN y MAX de la varilla, color ámbar claro o oscuro normal',
        warning: 'Cerca del mínimo o color muy oscuro/negro con residuos',
        critical: 'Por debajo del mínimo o presencia de espuma (posible refrigerante mezclado)',
      },
      {
        label: 'Nivel de refrigerante (agua)',
        ok: 'Depósito entre marcas MIN y MAX, color verde/azul sin turbidez',
        warning: 'Cerca del mínimo o color turbio',
        critical: 'Vacío, color lechoso o con aceite flotando — falla de empaque de culata',
      },
      {
        label: 'Temperatura del motor (tablero)',
        ok: 'Zona central del indicador durante operación normal',
        warning: 'Indicador en zona alta pero sin llegar al límite',
        critical: 'Indicador en rojo o luz de temperatura encendida — DETENER inmediatamente',
      },
      {
        label: 'Humo de escape',
        ok: 'Transparente o vapor blanco leve al arranque en frío',
        warning: 'Humo blanco persistente después de calentamiento',
        critical: 'Humo negro denso (combustión incompleta) o azul (quema de aceite)',
      },
      {
        label: 'Ruido del motor',
        ok: 'Vibración uniforme y constante, sin golpes ni crepitación',
        warning: 'Leve trepidación a ciertos regímenes',
        critical: 'Golpeteo metálico ("bielazo"), chasquidos o pérdida brusca de potencia',
      },
      {
        label: 'Nivel de combustible',
        ok: 'Suficiente para el recorrido programado + reserva mínima de 20 %',
        warning: 'Indicador en reserva (menos del 20 %)',
        critical: 'Indicador en vacío — riesgo de daño a la bomba de combustible',
      },
    ],
    anomalies: [
      'Humo negro: filtro de aire obstruido, inyectores sucios o exceso de combustible',
      'Humo azul: anillos de pistón desgastados o guías de válvulas con fuga de aceite',
      'Humo blanco persistente: refrigerante en cámara de combustión (empaque roto)',
      'Golpeteo metálico ("bielazo"): falta de lubricación — daño severo inminente',
      'Motor se apaga solo: filtro de combustible obstruido o falla en bomba de inyección',
      'Temperatura alta: termostato bloqueado, radiador obstruido o bomba de agua fallida',
      'Aceite color lechoso: mezcla con refrigerante — empaque de culata comprometido',
      'Pérdida de potencia repentina: turbocompresor dañado o fuga en colector de admisión',
    ],
    tips: [
      'Verificar aceite y refrigerante ANTES de encender el motor en cada jornada',
      'No acelerar bruscamente hasta que el motor alcance temperatura de operación',
      'Si la temperatura sube al rojo: apagar el motor y no añadir agua fría de inmediato — esperar que enfríe',
      'Reportar cualquier cambio en color del humo o en el sonido del motor antes de continuar la ruta',
      'El filtro de aire debe revisarse visualmente en cada mantenimiento — un filtro sucio reduce potencia y aumenta consumo',
      'Usar solo el tipo de aceite y combustible especificados por el fabricante',
    ],
  },
}
