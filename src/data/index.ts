import { tireData }   from './tireData'
import { brakeData }  from './brakeData'
import { engineData } from './engineData'
import { lightsData } from './lightsData'
import type { ComponentInfo } from './types'

export type { ComponentInfo }

export const allComponents: Record<string, ComponentInfo> = {
  ...tireData,
  ...brakeData,
  ...engineData,
  ...lightsData,
}
