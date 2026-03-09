import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  demoMoveSizes,
  demoMoveTypes,
  dispatchDays,
  dispatchJobs,
  quoteDemoPricing,
  quoteMoveAccessOptions,
  routeStops,
  type DemoMoveSize,
  type DemoMoveType,
  type DispatchJobType,
  type RouteStopType,
} from '../config/smartTools'
import { CustomerPortalDemo } from './customer-portal/CustomerPortalDemo'

type SmartToolsSuiteProps = {
  email: string
}

type QuoteDemoState = {
  moveType: DemoMoveType | ''
  moveSize: DemoMoveSize | ''
  fromLocation: string
  toLocation: string
  desiredDate: string
  access: (typeof quoteMoveAccessOptions)[number] | ''
  packingHelp: 'No packing help' | 'Partial packing help' | 'Full packing help' | ''
}

type QuoteDemoResult = {
  serviceType: string
  crewSuggestion: 'Solo' | 'Small Crew'
  recommendedCrew: string
  timeRange: string
  estimatedCostRange: string
  pricingModel: 'Hourly (smaller local jobs)' | 'Flat-rate quote request (larger jobs)'
  planningNote: string
}

const initialQuoteDemoState: QuoteDemoState = {
  moveType: '',
  moveSize: '',
  fromLocation: '',
  toLocation: '',
  desiredDate: '',
  access: '',
  packingHelp: '',
}

type LeadChatAnswer = {
  moveKind: string
  scope: string
  size: string
  preferredDate: string
  crewPreference: string
  [key: string]: string
}

const initialLeadAnswer: LeadChatAnswer = {
  moveKind: '',
  scope: '',
  size: '',
  preferredDate: '',
  crewPreference: '',
}

const moveTypeFilters: Array<DispatchJobType | 'All types'> = [
  'All types',
  'Local move',
  'Delivery',
  'Larger move',
  'Cross-country consultation',
]

const routeTypeFilters: Array<RouteStopType | 'All'> = ['All', 'Delivery', 'Local move']

function toMailto(email: string, subject: string, body: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function calculateEstimate(values: QuoteDemoState): QuoteDemoResult {
  const normalizedSize: 'Small' | 'Medium' | 'Large' =
    values.moveSize === 'Small' || values.moveSize === 'Medium' || values.moveSize === 'Large'
      ? values.moveSize
      : 'Medium'
  const sizeProfiles: Record<'Small' | 'Medium' | 'Large', { movers: number; hoursLow: number; hoursHigh: number }> = {
    Small: { movers: 2, hoursLow: 2, hoursHigh: 4 },
    Medium: { movers: 3, hoursLow: 4, hoursHigh: 6 },
    Large: { movers: 4, hoursLow: 6, hoursHigh: 8 },
  }

  const sizeProfile = sizeProfiles[normalizedSize]
  const isLargerScope =
    values.moveType === 'Larger local move' ||
    values.moveType === 'Cross-country move' ||
    values.moveSize === 'Large'

  const hourAdjustments =
    (values.access === 'Stairs' || values.access === 'Both stairs and elevator' ? 1 : 0) +
    (values.packingHelp === 'Full packing help' ? 1 : 0)
  const hoursLow = sizeProfile.hoursLow
  const hoursHigh = sizeProfile.hoursHigh + hourAdjustments

  const minPrice = sizeProfile.movers * hoursLow * quoteDemoPricing.HOURLY_RATE_MIN
  const maxPrice = sizeProfile.movers * hoursHigh * quoteDemoPricing.HOURLY_RATE_MAX

  const hasComplexAccess = values.access === 'Stairs' || values.access === 'Both stairs and elevator'
  const needsExtraHands = isLargerScope || hasComplexAccess || values.packingHelp === 'Full packing help'

  const timeRange = `${hoursLow}-${hoursHigh} hours`

  const serviceType =
    values.moveType === 'Local delivery'
      ? 'Local delivery support'
      : isLargerScope
        ? 'Larger scope move planning'
        : 'Light local move support'

  return {
    serviceType,
    crewSuggestion: needsExtraHands ? 'Small Crew' : 'Solo',
    recommendedCrew: `${sizeProfile.movers} mover${sizeProfile.movers > 1 ? 's' : ''}`,
    timeRange,
    estimatedCostRange: `${currencyFormatter.format(minPrice)} - ${currencyFormatter.format(maxPrice)}`,
    pricingModel: isLargerScope ? 'Flat-rate quote request (larger jobs)' : 'Hourly (smaller local jobs)',
    planningNote:
      'Planning estimate only. Actual pricing depends on inventory, access conditions, and move details. Email for an official quote.',
  }
}

function getLeadSummary(answers: LeadChatAnswer) {
  const largerOrCrossCountry =
    answers.scope === 'Larger local' || answers.scope === 'Cross-country' || answers.size === 'Large home or office'

  const leadType = largerOrCrossCountry ? 'Comprehensive move lead' : 'Local service lead'
  const likelyServiceFit =
    answers.moveKind === 'Delivery'
      ? 'Local delivery workflow'
      : largerOrCrossCountry
        ? 'Larger move planning with staged coordination'
        : 'Light local move support'

  const nextAction = largerOrCrossCountry
    ? 'Request a formal quote review by email with full inventory and timing details.'
    : 'Send this intake summary to Dave for scheduling and quote follow-up.'

  return { leadType, likelyServiceFit, nextAction }
}

export function SmartToolsSuite({ email }: SmartToolsSuiteProps) {
  return (
    <section id="smart-tools" className="border-y border-white/10 bg-white/[0.02] py-20">
      <div className="container-shell">
        <p className="section-kicker">Optional premium digital experience</p>
        <h2 className="section-title mt-3">Smart tools demo features</h2>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-mist/90 md:text-base">
          These interactive modules are frontend-only workflow previews that show how a more modern customer
          experience could look: faster quote intake, clearer qualification, enhanced scheduling visibility, and cleaner
          route planning. For official project details, quotes, and scheduling, email Dave directly.
        </p>

        <div className="mt-12 grid gap-6">
          <CustomerPortalDemo email={email} />
          <InstantQuoteDemo email={email} />
          <LeadQualificationDemo email={email} />
          <DispatchSchedulingDemo />
          <RouteOptimizationDemo />
        </div>
      </div>
    </section>
  )
}

function InstantQuoteDemo({ email }: { email: string }) {
  const [values, setValues] = useState<QuoteDemoState>(initialQuoteDemoState)
  const [result, setResult] = useState<QuoteDemoResult | null>(null)

  const canSubmit = Boolean(
    values.moveType &&
      values.moveSize &&
      values.fromLocation.trim() &&
      values.toLocation.trim() &&
      values.desiredDate &&
      values.access &&
      values.packingHelp,
  )

  const resultEmailHref = useMemo(() => {
    if (!result) return ''

    const body = [
      'Smart Quote Demo Summary',
      '',
      `Move type: ${values.moveType}`,
      `Move size: ${values.moveSize}`,
      `From: ${values.fromLocation}`,
      `To: ${values.toLocation}`,
      `Desired date: ${values.desiredDate}`,
      `Access: ${values.access}`,
      `Packing help: ${values.packingHelp}`,
      '',
      `Demo service type: ${result.serviceType}`,
      `Recommended crew: ${result.recommendedCrew}`,
      `Demo crew suggestion: ${result.crewSuggestion}`,
      `Demo time range: ${result.timeRange}`,
      `Estimated cost range: ${result.estimatedCostRange}`,
      `Pricing model recommendation: ${result.pricingModel}`,
      '',
      'Please review and provide an official quote when possible.',
    ].join('\n')

    return toMailto(email, 'Smart quote demo request summary', body)
  }, [email, result, values])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) return
    setResult(calculateEstimate(values))
  }

  return (
    <article className="surface-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-white">Instant Quote Demo</h3>
        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-mist/90">
          Smart quote flow preview
        </span>
      </div>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <DemoSelect
          label="Move type"
          value={values.moveType}
          onChange={(value) => setValues((prev) => ({ ...prev, moveType: value as DemoMoveType }))}
          options={demoMoveTypes}
        />
        <DemoSelect
          label="Move size"
          value={values.moveSize}
          onChange={(value) => setValues((prev) => ({ ...prev, moveSize: value as DemoMoveSize }))}
          options={demoMoveSizes}
        />
        <DemoInput
          label="From location"
          value={values.fromLocation}
          onChange={(value) => setValues((prev) => ({ ...prev, fromLocation: value }))}
        />
        <DemoInput
          label="To location"
          value={values.toLocation}
          onChange={(value) => setValues((prev) => ({ ...prev, toLocation: value }))}
        />
        <DemoInput
          label="Desired date"
          type="date"
          value={values.desiredDate}
          onChange={(value) => setValues((prev) => ({ ...prev, desiredDate: value }))}
        />
        <DemoSelect
          label="Stairs / elevator"
          value={values.access}
          onChange={(value) =>
            setValues((prev) => ({
              ...prev,
              access: value as (typeof quoteMoveAccessOptions)[number],
            }))
          }
          options={[...quoteMoveAccessOptions]}
        />
        <div className="md:col-span-2">
          <DemoSelect
            label="Packing help needed"
            value={values.packingHelp}
            onChange={(value) =>
              setValues((prev) => ({
                ...prev,
                packingHelp: value as QuoteDemoState['packingHelp'],
              }))
            }
            options={['No packing help', 'Partial packing help', 'Full packing help']}
          />
        </div>

        <div className="md:col-span-2 flex flex-wrap gap-3 pt-1">
          <button
            type="submit"
            disabled={!canSubmit}
            className="focus-ring rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition enabled:hover:bg-accentSoft disabled:cursor-not-allowed disabled:opacity-50"
          >
            Generate demo estimate
          </button>
          <button
            type="button"
            className="focus-ring rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-mist transition hover:bg-white/10"
            onClick={() => {
              setValues(initialQuoteDemoState)
              setResult(null)
            }}
          >
            Reset
          </button>
        </div>
      </form>

      {result ? (
        <div className="mt-6 rounded-2xl border border-accent/40 bg-gradient-to-br from-accent/10 to-white/5 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <ResultItem label="Estimated service type" value={result.serviceType} />
            <ResultItem label="Recommended crew" value={result.recommendedCrew} />
            <ResultItem label="Estimated crew suggestion" value={result.crewSuggestion} />
            <ResultItem label="Estimated time range" value={result.timeRange} />
            <ResultItem label="Estimated cost range" value={result.estimatedCostRange} />
            <ResultItem label="Pricing model recommendation" value={result.pricingModel} />
          </div>
          <p className="mt-4 text-sm text-mist/90">{result.planningNote}</p>
          <a
            href={resultEmailHref}
            className="focus-ring mt-4 inline-flex rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Request a formal quote by email
          </a>
        </div>
      ) : null}
    </article>
  )
}

function LeadQualificationDemo({ email }: { email: string }) {
  const [answers, setAnswers] = useState<LeadChatAnswer>(initialLeadAnswer)
  const [step, setStep] = useState(0)

 const steps = [
  {
    prompt: 'What type of help do you need?',
    key: 'moveKind',
    options: ['Light local move', 'Delivery', 'Larger local move', 'Cross-country move'],
  },
  {
    prompt: 'Where are you moving from?',
    key: 'originType',
    options: ['Apartment', 'House', 'Office', 'Storage unit'],
  },
  {
    prompt: 'Where are you moving to?',
    key: 'destinationType',
    options: ['Apartment', 'House', 'Office', 'Storage unit'],
  },
  {
    prompt: 'Are there stairs or elevators involved?',
    key: 'access',
    options: ['No stairs', 'Stairs', 'Elevator access', 'Not sure'],
  },
  {
    prompt: 'Do you need packing help?',
    key: 'packing',
    options: ['No packing needed', 'Partial packing help', 'Full packing help'],
  },
  {
    prompt: 'Any large or special items?',
    key: 'specialItems',
    options: ['None', 'Piano', 'Large appliances', 'Heavy furniture'],
  },
  {
    prompt: 'When are you planning the move?',
    key: 'preferredDate',
    options: ['This week', 'Next 2 weeks', 'Later this month', 'Flexible'],
  }
]

  const isComplete = step >= steps.length
  const summary = isComplete ? getLeadSummary(answers) : null

  const summaryEmailHref = useMemo(() => {
    if (!summary) return ''
    const body = [
      'Lead Intake Demo Summary',
      '',
      `Move kind: ${answers.moveKind}`,
      `Scope: ${answers.scope}`,
      `Size: ${answers.size}`,
      `Preferred date: ${answers.preferredDate}`,
      `Crew preference: ${answers.crewPreference}`,
      '',
      `Lead type: ${summary.leadType}`,
      `Likely service fit: ${summary.likelyServiceFit}`,
      `Recommended next action: ${summary.nextAction}`,
      '',
      'Please review and follow up with official next steps.',
    ].join('\n')

    return toMailto(email, 'Lead intake demo summary', body)
  }, [answers, email, summary])

  return (
    <article className="surface-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-white">AI Lead Qualification Chatbot</h3>
        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-mist/90">
          Modern intake experience demo
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-white/10 bg-ink/45 p-4">
          <p className="mb-4 text-xs uppercase tracking-[0.12em] text-accentSoft">Conversation preview</p>
          <div className="space-y-3">
            {steps.map((chatStep, index) => {
              const value = answers[chatStep.key]
              if (!value && index >= step) return null

              return (
                <div key={chatStep.key} className="space-y-2">
                  <p className="max-w-[90%] rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white">
                    {chatStep.prompt}
                  </p>
                  {value ? (
                    <p className="ml-auto max-w-[90%] rounded-2xl border border-accent/40 bg-accent/15 px-3 py-2 text-sm text-mist">
                      {value}
                    </p>
                  ) : null}
                </div>
              )
            })}
          </div>

          {!isComplete ? (
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-sm font-medium text-white">{steps[step].prompt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {steps[step].options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="focus-ring rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-mist transition hover:bg-white/10"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [steps[step].key]: option }))
                      setStep((current) => current + 1)
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 border-t border-white/10 pt-4">
              <button
                type="button"
                className="focus-ring rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-mist transition hover:bg-white/10"
                onClick={() => {
                  setAnswers(initialLeadAnswer)
                  setStep(0)
                }}
              >
                Restart intake demo
              </button>
            </div>
          )}
        </div>

        <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Lead summary</p>
          {summary ? (
            <div className="mt-4 space-y-3 text-sm">
              <ResultItem label="Lead type" value={summary.leadType} />
              <ResultItem label="Likely service fit" value={summary.likelyServiceFit} />
              <ResultItem label="Next recommended action" value={summary.nextAction} />
              <p className="pt-1 text-xs text-mist/80">
                Demo intake assistant preview. Final scheduling and quote details are handled directly over email.
              </p>
              <a
                href={summaryEmailHref}
                className="focus-ring inline-flex rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accentSoft"
              >
                Email this move summary
              </a>
            </div>
          ) : (
            <p className="mt-4 text-sm text-mist/80">Answer the guided prompts to generate a lead summary card.</p>
          )}
        </aside>
      </div>
    </article>
  )
}

function DispatchSchedulingDemo() {
  const [selectedDay, setSelectedDay] = useState<(typeof dispatchDays)[number]>('Today')
  const [typeFilter, setTypeFilter] = useState<DispatchJobType | 'All types'>('All types')
  const [selectedJobId, setSelectedJobId] = useState<string>(dispatchJobs[0]?.id ?? '')

  const filteredJobs = useMemo(
    () =>
      dispatchJobs.filter((job) => {
        const dayMatch = job.day === selectedDay
        const typeMatch = typeFilter === 'All types' ? true : job.type === typeFilter
        return dayMatch && typeMatch
      }),
    [selectedDay, typeFilter],
  )

  const selectedJob = filteredJobs.find((job) => job.id === selectedJobId) ?? filteredJobs[0] ?? null

  const recommendation = useMemo(() => {
    if (!filteredJobs.length) {
      return {
        crew: 'Solo',
        window: 'No jobs match this view yet',
        fit: 'Try viewing all move types for this day.',
      }
    }

    const hasLargerScope = filteredJobs.some(
      (job) => job.type === 'Larger move' || job.type === 'Cross-country consultation' || job.estimatedHours >= 5,
    )
    const hasMultipleDeliveries = filteredJobs.filter((job) => job.type === 'Delivery').length >= 2

    return {
      crew: hasLargerScope ? 'Small Crew' : 'Solo',
      window: hasMultipleDeliveries
        ? 'Batch delivery windows around midday for tighter transitions.'
        : 'Space move windows with 30-minute buffers for setup and wrap-up.',
      fit: hasLargerScope
        ? 'Best day fit: prioritize larger move scopes first, then shorter follow-ups.'
        : 'Best day fit: local moves and deliveries with shorter service windows.',
    }
  }, [filteredJobs])

  return (
    <article className="surface-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-white">AI Dispatch &amp; Scheduling</h3>
        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-mist/90">
          Enhanced scheduling preview
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            {dispatchDays.map((day) => (
              <button
                key={day}
                type="button"
                className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedDay === day
                    ? 'bg-accent text-white'
                    : 'border border-white/20 bg-white/5 text-mist hover:bg-white/10'
                }`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>

          <label className="mb-2 block text-sm font-medium text-white" htmlFor="dispatch-type-filter">
            Filter move type
          </label>
          <select
            id="dispatch-type-filter"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value as DispatchJobType | 'All types')}
            className="focus-ring mb-4 w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-2.5 text-sm text-white"
          >
            {moveTypeFilters.map((filter) => (
              <option key={filter} value={filter}>
                {filter}
              </option>
            ))}
          </select>

          <div className="space-y-3">
            {filteredJobs.length ? (
              filteredJobs.map((job) => (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => setSelectedJobId(job.id)}
                  className={`focus-ring block w-full rounded-xl border px-4 py-3 text-left transition ${
                    selectedJob?.id === job.id
                      ? 'border-accent/70 bg-accent/10'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{job.title}</p>
                  <p className="mt-1 text-xs text-mist/80">
                    {job.type} • {job.timeWindow} • {job.suggestedCrew}
                  </p>
                </button>
              ))
            ) : (
              <p className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist/80">
                No jobs in this filter view.
              </p>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs uppercase tracking-[0.12em] text-accentSoft">Smart recommendation</p>
          <div className="mt-4 space-y-3 text-sm">
            <ResultItem label="Suggested crew profile" value={recommendation.crew} />
            <ResultItem label="Tighter scheduling note" value={recommendation.window} />
            <ResultItem label="Best-fit day mix" value={recommendation.fit} />
          </div>

          {selectedJob ? (
            <div className="mt-5 rounded-xl border border-white/10 bg-ink/35 p-3 text-sm">
              <p className="font-semibold text-white">Selected job details</p>
              <p className="mt-1 text-mist/90">{selectedJob.title}</p>
              <p className="mt-1 text-xs text-mist/80">
                {selectedJob.location} • {selectedJob.timeWindow} • {selectedJob.access}
              </p>
            </div>
          ) : null}

          <p className="mt-4 text-xs text-mist/75">
            Dispatch board is an interactive planning demo. Final scheduling is coordinated directly with clients.
          </p>
        </aside>
      </div>
    </article>
  )
}

function RouteOptimizationDemo() {
  const [stopTypeFilter, setStopTypeFilter] = useState<RouteStopType | 'All'>('All')
  const [prioritizeDeliveries, setPrioritizeDeliveries] = useState(true)
  const [startZone, setStartZone] = useState<'West' | 'Central' | 'East'>('West')

  const visibleStops = useMemo(
    () => routeStops.filter((stop) => (stopTypeFilter === 'All' ? true : stop.type === stopTypeFilter)),
    [stopTypeFilter],
  )

  const optimizedStops = useMemo(() => {
    const zoneWeight = { West: 0, Central: 1, East: 2 }
    const startWeight = zoneWeight[startZone]

    return [...visibleStops].sort((a, b) => {
      if (prioritizeDeliveries && a.type !== b.type) {
        return a.type === 'Delivery' ? -1 : 1
      }

      const aDistance = Math.abs(zoneWeight[a.zone] - startWeight)
      const bDistance = Math.abs(zoneWeight[b.zone] - startWeight)
      if (aDistance !== bDistance) return aDistance - bDistance

      return a.label.localeCompare(b.label)
    })
  }, [prioritizeDeliveries, startZone, visibleStops])

  const efficiencyNote =
    optimizedStops.length <= 1
      ? 'Add more stops to compare ordering improvements.'
      : prioritizeDeliveries
        ? 'Priority mode batches faster delivery stops early, then schedules longer move windows.'
        : 'Balanced mode groups stops by zone proximity for steadier travel flow.'

  const firstStop = optimizedStops[0]
  const lastStop = optimizedStops[optimizedStops.length - 1]

  return (
    <article className="surface-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-white">AI Route Optimization</h3>
        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-mist/90">
          Interactive planning demo
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <div>
            <label htmlFor="route-type-filter" className="mb-2 block text-sm font-medium text-white">
              Stop type
            </label>
            <select
              id="route-type-filter"
              value={stopTypeFilter}
              onChange={(event) => setStopTypeFilter(event.target.value as RouteStopType | 'All')}
              className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-2.5 text-sm text-white"
            >
              {routeTypeFilters.map((filter) => (
                <option key={filter} value={filter}>
                  {filter}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="start-zone" className="mb-2 block text-sm font-medium text-white">
              Start zone
            </label>
            <select
              id="start-zone"
              value={startZone}
              onChange={(event) => setStartZone(event.target.value as 'West' | 'Central' | 'East')}
              className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-2.5 text-sm text-white"
            >
              <option value="West">West</option>
              <option value="Central">Central</option>
              <option value="East">East</option>
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-mist">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-white/20 bg-ink/60 text-accent focus:ring-accent"
              checked={prioritizeDeliveries}
              onChange={(event) => setPrioritizeDeliveries(event.target.checked)}
            />
            Prioritize delivery stops first
          </label>

          <div className="rounded-xl border border-white/10 bg-ink/35 p-4">
            <p className="text-sm font-semibold text-white">Efficiency note</p>
            <p className="mt-2 text-sm text-mist/85">{efficiencyNote}</p>
            <p className="mt-3 text-xs text-mist/75">
              Demo route logic uses mock zone sequencing only. No live traffic or map API data is used.
            </p>
          </div>
        </div>

        <div>
          <ol className="space-y-3" aria-label="Optimized stop sequence">
            {optimizedStops.map((stop, index) => (
              <li key={stop.id} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="text-sm font-semibold text-white">
                  {index + 1}. {stop.label}
                </p>
                <p className="mt-1 text-xs text-mist/80">
                  {stop.type} • {stop.zone} zone • {stop.durationHint}
                </p>
              </li>
            ))}
          </ol>

          {optimizedStops.length ? (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <ResultItem label="Suggested first stop" value={firstStop ? firstStop.label : '—'} />
              <ResultItem label="Suggested last stop" value={lastStop ? lastStop.label : '—'} />
            </div>
          ) : (
            <p className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist/80">
              No stops in this filter view.
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

function ResultItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-ink/35 px-3 py-2.5">
      <p className="text-[11px] uppercase tracking-[0.12em] text-mist/60">{label}</p>
      <p className="mt-1 text-sm text-white">{value}</p>
    </div>
  )
}

function DemoInput({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-2.5 text-sm text-white"
      />
    </div>
  )
}

function DemoSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white">{label}</label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-2.5 text-sm text-white"
      >
        <option value="">Select one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}
