import type { PortalDocument } from '../../data/mockMovePortalData'

type DocumentsCardProps = {
  documents: PortalDocument[]
  onPreview: (document: PortalDocument) => void
}

export function DocumentsCard({ documents, onPreview }: DocumentsCardProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Documents</p>
      <ul className="mt-4 space-y-2">
        {documents.map((document) => (
          <li
            key={document.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink/35 px-3 py-2.5"
          >
            <div>
              <p className="text-sm font-semibold text-white">{document.name}</p>
              <span className="mt-1 inline-flex rounded-full border border-white/20 bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-mist/80">
                {document.type}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onPreview(document)}
              className="focus-ring rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/[0.12]"
            >
              Preview
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}