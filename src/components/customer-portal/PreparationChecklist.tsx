import type { PortalChecklistItem } from '../../data/mockMovePortalData'

type PreparationChecklistProps = {
  items: PortalChecklistItem[]
  completedCount: number
  onToggle: (id: string) => void
}

export function PreparationChecklist({ items, completedCount, onToggle }: PreparationChecklistProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Preparation Checklist</p>
        <span className="text-xs text-mist/70">
          {completedCount}/{items.length} complete
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-ink/35 px-3 py-2.5 text-sm text-mist">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => onToggle(item.id)}
                className="mt-0.5 h-4 w-4 rounded border-white/20 bg-ink/60 text-accent focus:ring-accent"
              />
              <span className={item.done ? 'text-mist/70 line-through' : 'text-white'}>{item.item}</span>
            </label>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-mist/80">Completing these steps can help make move day smoother.</p>
    </section>
  )
}