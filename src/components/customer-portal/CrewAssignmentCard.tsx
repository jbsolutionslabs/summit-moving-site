import type { PortalCrewMember } from '../../data/mockMovePortalData'

type CrewAssignmentCardProps = {
  crew: PortalCrewMember[]
  arrivalWindow: string
}

export function CrewAssignmentCard({ crew, arrivalWindow }: CrewAssignmentCardProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Crew Assignment</p>
      <ul className="mt-4 space-y-3">
        {crew.map((member) => (
          <li key={member.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink/35 px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-xs font-semibold text-white">
              {member.name.slice(0, 1)}
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{member.name}</p>
              <p className="text-xs text-mist/80">{member.role}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-mist/80">Your crew will arrive during the scheduled arrival window ({arrivalWindow}).</p>
    </section>
  )
}