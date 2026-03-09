import type { PortalMoveDetails } from '../../data/mockMovePortalData'

type MoveDetailsCardProps = {
  details: PortalMoveDetails
}

export function MoveDetailsCard({ details }: MoveDetailsCardProps) {
  const detailRows = [
    { label: 'Service Type', value: details.serviceType },
    { label: 'Origin', value: details.origin },
    { label: 'Destination', value: details.destination },
    { label: 'Distance', value: details.distance },
    { label: 'Crew', value: details.crew },
    { label: 'Truck', value: details.truck },
    { label: 'Date', value: details.date },
    { label: 'Arrival Window', value: details.arrivalWindow },
  ]

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Move Details</p>
      <dl className="mt-4 space-y-2">
        {detailRows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-ink/35 px-3 py-2.5"
          >
            <dt className="text-xs uppercase tracking-[0.1em] text-mist/65">{row.label}</dt>
            <dd className="text-right text-sm text-white">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}