type MoveSummaryCardProps = {
  moveId: string
  serviceType: string
  moveDate: string
  arrivalWindow: string
  originLabel: string
  destinationLabel: string
  distanceLabel: string
  crewType: string
  crewSize: number
  truckType: string
}

export function MoveSummaryCard({
  moveId,
  serviceType,
  moveDate,
  arrivalWindow,
  originLabel,
  destinationLabel,
  distanceLabel,
  crewType,
  crewSize,
  truckType,
}: MoveSummaryCardProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Move Summary</p>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <SummaryItem label="Move ID" value={moveId} />
        <SummaryItem label="Service" value={serviceType} />
        <SummaryItem label="Move Date" value={moveDate} />
        <SummaryItem label="Arrival Window" value={arrivalWindow} />
        <SummaryItem label="Route" value={`${originLabel} → ${destinationLabel}`} />
        <SummaryItem label="Distance" value={distanceLabel} />
        <SummaryItem label="Crew" value={`${crewType} (${crewSize} movers)`} />
        <SummaryItem label="Truck" value={truckType} />
      </dl>
    </section>
  )
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-ink/35 px-3 py-2.5">
      <dt className="text-[11px] uppercase tracking-[0.12em] text-mist/65">{label}</dt>
      <dd className="mt-1 text-sm text-white">{value}</dd>
    </div>
  )
}