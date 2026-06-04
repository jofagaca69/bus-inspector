export interface CheckItem {
  label: string
  ok: string
  warning: string
  critical: string
}

export interface ComponentInfo {
  id: string
  name: string
  position: string
  category: 'tire' | 'brake' | 'engine' | 'lights'
  description: string
  checks: CheckItem[]
  anomalies: string[]
  tips: string[]
}
