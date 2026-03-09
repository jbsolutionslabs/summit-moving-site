import { useEffect, useMemo, useRef, useState } from 'react'
import {
  demoMovePortal,
  type PortalChecklistItem,
  type PortalDocument,
  type PortalTimelineItem,
} from '../../data/mockMovePortalData'
import { CrewAssignmentCard } from './CrewAssignmentCard'
import { DocumentsCard } from './DocumentsCard'
import { MoveDetailsCard } from './MoveDetailsCard'
import { MoveStatusTimeline } from './MoveStatusTimeline'
import { MoveSummaryCard } from './MoveSummaryCard'
import { PreparationChecklist } from './PreparationChecklist'

type CustomerPortalDemoProps = {
  email: string
}

const statusCycleIds = ['assigned', 'enroute', 'inprogress', 'completed'] as const

export function CustomerPortalDemo({ email }: CustomerPortalDemoProps) {
  const [statusIndex, setStatusIndex] = useState(0)
  const [checklistItems, setChecklistItems] = useState<PortalChecklistItem[]>(demoMovePortal.checklist)
  const [activeDocument, setActiveDocument] = useState<PortalDocument | null>(null)

  const timeline = useMemo<PortalTimelineItem[]>(() => {
    const activeStatusId = statusCycleIds[statusIndex]
    const currentIndex = demoMovePortal.timeline.findIndex((item) => item.id === activeStatusId)

    return demoMovePortal.timeline.map((item, index) => {
      if (index < currentIndex) return { ...item, state: 'complete' }
      if (index === currentIndex) return { ...item, state: 'current' }
      return { ...item, state: 'upcoming' }
    })
  }, [statusIndex])

  const currentStatusLabel = timeline.find((item) => item.state === 'current')?.label ?? demoMovePortal.status

  const checklistCompleteCount = checklistItems.filter((item) => item.done).length

  return (
    <article className="surface-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accentSoft">Customer Portal Preview</p>
          <h3 className="mt-2 text-xl font-semibold text-white md:text-2xl">Move-Day Updates Demo</h3>
        </div>
        <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accentSoft">
          Premium Feature Preview
        </span>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist/90">
        See how customers can review move details, track progress, and prepare for moving day in one clean, modern
        experience.
      </p>
      <p className="mt-2 text-xs text-mist/70">Demo preview of a customer move tracking experience.</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-sm text-mist/90">
          Current status: <span className="font-semibold text-white">{currentStatusLabel}</span>
        </p>
        <button
          type="button"
          onClick={() => setStatusIndex((prev) => (prev + 1) % statusCycleIds.length)}
          className="focus-ring rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accentSoft"
        >
          Simulate Status Update
        </button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <MoveSummaryCard
          moveId={demoMovePortal.moveId}
          serviceType={demoMovePortal.serviceType}
          moveDate={demoMovePortal.moveDate}
          arrivalWindow={demoMovePortal.arrivalWindow}
          originLabel={demoMovePortal.originLabel}
          destinationLabel={demoMovePortal.destinationLabel}
          distanceLabel={demoMovePortal.distanceLabel}
          crewType={demoMovePortal.crewType}
          crewSize={demoMovePortal.crewSize}
          truckType={demoMovePortal.truckType}
        />
        <CrewAssignmentCard crew={demoMovePortal.crew} arrivalWindow={demoMovePortal.arrivalWindow} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <MoveStatusTimeline timeline={timeline} />
        <PreparationChecklist
          items={checklistItems}
          completedCount={checklistCompleteCount}
          onToggle={(id: string) => {
            setChecklistItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
          }}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <MoveDetailsCard details={demoMovePortal.details} />
        <DocumentsCard documents={demoMovePortal.documents} onPreview={setActiveDocument} />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.05] to-accent/10 p-5">
        <p className="text-sm text-mist/90">Need to update your move details or ask a question?</p>
        <a
          href={`mailto:${email}?subject=Move%20Question%20for%20imovethings`}
          className="focus-ring mt-3 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accentSoft"
        >
          Email Dave
        </a>
      </div>

      {activeDocument ? <DocumentPreviewModal doc={activeDocument} onClose={() => setActiveDocument(null)} /> : null}
    </article>
  )
}

function DocumentPreviewModal({
  doc,
  onClose,
}: {
  doc: PortalDocument
  onClose: () => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onEscape)
    closeButtonRef.current?.focus()

    return () => {
      window.document.body.style.overflow = ''
      window.removeEventListener('keydown', onEscape)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-preview-title"
        aria-describedby="document-preview-body"
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-ink p-6 shadow-soft"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Document Preview</p>
            <h4 id="document-preview-title" className="mt-1 text-lg font-semibold text-white">
              {doc.previewTitle}
            </h4>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-mist transition hover:bg-white/10"
          >
            Close
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p id="document-preview-body" className="text-sm text-mist/90">
            {doc.previewBody}
          </p>
        </div>
      </div>
    </div>
  )
}