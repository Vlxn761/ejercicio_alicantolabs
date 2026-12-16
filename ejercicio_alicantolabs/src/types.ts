export type PlanId = 'dbs' | 'pbs'

export type View = PlanId | 'compare' | 'home'

export interface Movement {
  period: number
  material: 'ore' | 'waste'
  dest: 'Plant' | 'Dump'
  qty: number
}

export interface CapacityUsage {
  period: number
  usage: number
  capacity: number
}

export interface PeriodValue {
  period: number
  undiscounted: number
  discounted: number
  pct: number 
  acc: number  
}

export interface PlanData {
  movements: Movement[]
  mine: CapacityUsage[]
  plant: CapacityUsage[]
  value: PeriodValue[]
}