import type { PortalTimelineItem } from '../../data/mockMovePortalData'

type MoveStatusTimelineProps = {
  timeline: PortalTimelineItem[]
}

export function MoveStatusTimeline({ timeline }: MoveStatusTimelineProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Move Status Timeline</p>
      <ol className="mt-4 space-y-3" aria-label="Move status timeline">
        {timeline.map((step) => {
          const tone =
            step.state === 'complete'
              ? 'border-emerald-300/40 bg-emerald-300/10 text-emerald-200'
              : step.state === 'current'
                ? 'border-accent/60 bg-accent/15 text-accentSoft'
                : 'border-white/15 bg-white/[0.03] text-mist/65'

          return (
            <li key={step.id} className={`rounded-xl border p-3 transition ${tone}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <TimelineDot state={step.state} />
                  <div>
                    <p className="text-sm font-semibold text-white">{step.label}</p>
                    <p className="mt-0.5 text-xs text-current">{step.state === 'current' ? 'Current step' : step.time}</p>
                  </div>
                </div>
                <span className="text-xs text-current">{step.state === 'current' ? step.time : ''}</span>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function TimelineDot({ state }: { state: PortalTimelineItem['state'] }) {
  const style =
    state === 'complete'
      ? 'border-emerald-300/50 bg-emerald-300/80'
      : state === 'current'
        ? 'border-accent/60 bg-accent'
        : 'border-white/30 bg-transparent'

  return <span aria-hidden="true" className={`mt-0.5 h-3.5 w-3.5 rounded-full border ${style}`} />
}