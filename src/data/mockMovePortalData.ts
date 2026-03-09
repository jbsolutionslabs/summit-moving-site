export type PortalTimelineState = 'complete' | 'current' | 'upcoming'

export type PortalTimelineItem = {
  id: string
  label: string
  state: PortalTimelineState
  time: string
}

export type PortalCrewMember = {
  id: string
  name: string
  role: string
}

export type PortalChecklistItem = {
  id: string
  item: string
  done: boolean
}

export type PortalDocument = {
  id: string
  name: string
  type: 'PDF'
  previewTitle: string
  previewBody: string
}

export type PortalMoveDetails = {
  serviceType: string
  origin: string
  destination: string
  distance: string
  crew: string
  truck: string
  date: string
  arrivalWindow: string
}

export type DemoMovePortal = {
  moveId: string
  customerName: string
  serviceType: string
  moveDate: string
  arrivalWindow: string
  originLabel: string
  destinationLabel: string
  distanceLabel: string
  crewType: string
  crewSize: number
  truckType: string
  status: string
  timeline: PortalTimelineItem[]
  crew: PortalCrewMember[]
  checklist: PortalChecklistItem[]
  details: PortalMoveDetails
  documents: PortalDocument[]
}

export const demoMovePortal: DemoMovePortal = {
  moveId: 'IMT-4821',
  customerName: 'Alex Ramirez',
  serviceType: 'Light Local Move',
  moveDate: 'July 12',
  arrivalWindow: '9:00 AM – 11:00 AM',
  originLabel: 'Apartment',
  destinationLabel: 'House',
  distanceLabel: '8 miles',
  crewType: 'Small Crew',
  crewSize: 3,
  truckType: 'Standard moving truck',
  status: 'Crew Assigned',
  timeline: [
    { id: 'submitted', label: 'Move Request Submitted', state: 'complete', time: 'Jul 2' },
    { id: 'quote', label: 'Quote Sent', state: 'complete', time: 'Jul 2' },
    { id: 'confirmed', label: 'Move Confirmed', state: 'complete', time: 'Jul 3' },
    { id: 'assigned', label: 'Crew Assigned', state: 'current', time: 'Jul 10' },
    { id: 'enroute', label: 'En Route', state: 'upcoming', time: 'Move Day' },
    { id: 'inprogress', label: 'Move In Progress', state: 'upcoming', time: 'Move Day' },
    { id: 'completed', label: 'Move Completed', state: 'upcoming', time: 'Move Day' },
  ],
  crew: [
    { id: 'crew1', name: 'Carlos', role: 'Lead mover' },
    { id: 'crew2', name: 'Jordan', role: 'Mover' },
    { id: 'crew3', name: 'Tyler', role: 'Mover' },
  ],
  checklist: [
    { id: 'check1', item: 'Confirm parking access', done: false },
    { id: 'check2', item: 'Reserve elevator if required', done: false },
    { id: 'check3', item: 'Label fragile items', done: true },
    { id: 'check4', item: 'Disconnect appliances', done: false },
    { id: 'check5', item: 'Set aside an essentials bag', done: false },
  ],
  details: {
    serviceType: 'Light Local Move',
    origin: 'Apartment',
    destination: 'House',
    distance: '8 miles',
    crew: '3 movers',
    truck: 'Standard moving truck',
    date: 'July 12',
    arrivalWindow: '9:00 AM – 11:00 AM',
  },
  documents: [
    {
      id: 'doc1',
      name: 'Move Summary',
      type: 'PDF',
      previewTitle: 'Move Summary',
      previewBody:
        'This preview shows a simplified move summary for the scheduled job, including service type, date, and arrival window.',
    },
    {
      id: 'doc2',
      name: 'Preparation Checklist',
      type: 'PDF',
      previewTitle: 'Preparation Checklist',
      previewBody: 'This preview shows a sample checklist customers can use to get ready before move day.',
    },
    {
      id: 'doc3',
      name: 'Service Details',
      type: 'PDF',
      previewTitle: 'Service Details',
      previewBody:
        'This preview shows a sample service overview. In a full system, customers could review key move details here.',
    },
  ],
}