export type DemoMoveType = 'Light local move' | 'Local delivery' | 'Larger local move' | 'Cross-country move'
export type DemoMoveSize = 'Small' | 'Medium' | 'Large' | 'Not sure yet'

export const demoMoveTypes: DemoMoveType[] = [
  'Light local move',
  'Local delivery',
  'Larger local move',
  'Cross-country move',
]

export const demoMoveSizes: DemoMoveSize[] = ['Small', 'Medium', 'Large', 'Not sure yet']

export const quoteDemoPricing = {
  HOURLY_RATE_MIN: 120,
  HOURLY_RATE_MAX: 180,
} as const

export const quoteMoveAccessOptions = ['No stairs', 'Stairs', 'Elevator', 'Both stairs and elevator'] as const

export const dispatchDays = ['Today', 'Tomorrow'] as const

export type DispatchDay = (typeof dispatchDays)[number]

export type DispatchJobType = 'Local move' | 'Delivery' | 'Larger move' | 'Cross-country consultation'

export type DispatchJob = {
  id: string
  title: string
  type: DispatchJobType
  location: string
  day: DispatchDay
  timeWindow: string
  estimatedHours: number
  access: 'Easy access' | 'Stairs' | 'Elevator'
  suggestedCrew: 'Solo' | 'Small Crew'
}

export const dispatchJobs: DispatchJob[] = [
  {
    id: 'job-01',
    title: 'Condo to apartment move',
    type: 'Local move',
    location: 'Greater Los Angeles area',
    day: 'Today',
    timeWindow: '8:00 AM - 11:00 AM',
    estimatedHours: 3,
    access: 'Elevator',
    suggestedCrew: 'Solo',
  },
  {
    id: 'job-02',
    title: 'Furniture delivery and setup',
    type: 'Delivery',
    location: 'Greater Los Angeles area',
    day: 'Today',
    timeWindow: '12:00 PM - 2:00 PM',
    estimatedHours: 2,
    access: 'Easy access',
    suggestedCrew: 'Solo',
  },
  {
    id: 'job-03',
    title: 'Three-bedroom local relocation',
    type: 'Larger move',
    location: 'Greater Los Angeles area',
    day: 'Tomorrow',
    timeWindow: '9:00 AM - 2:00 PM',
    estimatedHours: 5,
    access: 'Stairs',
    suggestedCrew: 'Small Crew',
  },
  {
    id: 'job-04',
    title: 'Cross-country move planning call',
    type: 'Cross-country consultation',
    location: 'Remote planning',
    day: 'Tomorrow',
    timeWindow: '3:00 PM - 4:00 PM',
    estimatedHours: 1,
    access: 'Easy access',
    suggestedCrew: 'Solo',
  },
]

export type RouteStopType = 'Delivery' | 'Local move'

export type RouteStop = {
  id: string
  label: string
  type: RouteStopType
  zone: 'West' | 'Central' | 'East'
  durationHint: string
}

export const routeStops: RouteStop[] = [
  {
    id: 'stop-a',
    label: 'Morning delivery stop',
    type: 'Delivery',
    zone: 'West',
    durationHint: 'Quick handoff',
  },
  {
    id: 'stop-b',
    label: 'Small apartment move',
    type: 'Local move',
    zone: 'Central',
    durationHint: 'Moderate load',
  },
  {
    id: 'stop-c',
    label: 'Two-item delivery',
    type: 'Delivery',
    zone: 'Central',
    durationHint: 'Quick handoff',
  },
  {
    id: 'stop-d',
    label: 'Storage pickup move',
    type: 'Local move',
    zone: 'East',
    durationHint: 'Heavier access time',
  },
]