import { useState } from 'react'
import type { FormEvent } from 'react'
import { siteConfig } from './config/site'
import { SmartToolsSuite } from './components/SmartToolsSuite'

type FormState = {
  name: string
  email: string
  moveType: string
  moveSize: string
  fromLocation: string
  toLocation: string
  desiredDate: string
  message: string
  companyWebsite: string
}

type FormErrors = Partial<Record<keyof Omit<FormState, 'companyWebsite'>, string>>

const initialFormState: FormState = {
  name: '',
  email: '',
  moveType: '',
  moveSize: '',
  fromLocation: '',
  toLocation: '',
  desiredDate: '',
  message: '',
  companyWebsite: '',
}

const requiredFields: Array<keyof Omit<FormState, 'companyWebsite'>> = [
  'name',
  'email',
  'moveType',
  'moveSize',
  'fromLocation',
  'toLocation',
  'desiredDate',
  'message',
]

function App() {
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const currentYear = new Date().getFullYear()

  const validate = () => {
    const nextErrors: FormErrors = {}

    requiredFields.forEach((field) => {
      if (!formState[field].trim()) {
        nextErrors[field] = 'This field is required.'
      }
    })

    if (formState.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const buildEmailBody = () => {
    return [
      'New quote request from imovethings website',
      '',
      `Name: ${formState.name}`,
      `Email: ${formState.email}`,
      `Move Type: ${formState.moveType}`,
      `Move Size: ${formState.moveSize}`,
      `From Location: ${formState.fromLocation}`,
      `To Location: ${formState.toLocation}`,
      `Desired Date: ${formState.desiredDate}`,
      '',
      'Message:',
      formState.message,
    ].join('\n')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitState('idle')
    setSubmitMessage('')

    if (formState.companyWebsite.trim()) {
      return
    }

    if (!validate()) {
      setSubmitState('error')
      setSubmitMessage('Please review the highlighted fields and try again.')
      return
    }

    if (siteConfig.form.mode === 'external' && siteConfig.form.externalEndpoint) {
      try {
        await fetch(siteConfig.form.externalEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formState),
        })

        setSubmitState('success')
        setSubmitMessage('Request sent. Thank you — we will be in touch by email.')
        setFormState(initialFormState)
      } catch {
        setSubmitState('error')
        setSubmitMessage('Something went wrong. Please email Dave directly.')
      }

      return
    }

    const subject = encodeURIComponent('Quote request — imovethings website')
    const body = encodeURIComponent(buildEmailBody())
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setSubmitState('success')
    setSubmitMessage('Your email draft is opening now.')
  }

  return (
    <div className="relative overflow-x-hidden bg-ink text-mist">
      <a
        href="#main-content"
        className="focus-ring sr-only z-50 rounded-md bg-white px-3 py-2 text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-md">
        <div className="container-shell flex h-20 items-center justify-between">
          <a href="#top" className="focus-ring text-xl font-semibold tracking-tight text-white">
            {siteConfig.companyName}
          </a>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 overflow-x-auto whitespace-nowrap text-sm lg:flex"
          >
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring font-medium text-mist/90 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#quote"
            className="focus-ring rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accentSoft"
          >
            Get a Quote
          </a>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="relative border-b border-white/10 bg-hero-radial">
          <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] opacity-20" />
          <div className="container-shell relative py-20 md:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="animate-fadeUp motion-reduce:animate-none">
                <p className="section-kicker">Greater Los Angeles moving support</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-tight">
                  Local moves and deliveries, handled with experience and clear communication.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-mist/90 md:text-lg">
                  With {siteConfig.ownerExperienceYears} years of owner experience, {siteConfig.companyName}{' '}
                  specializes in light local moves and deliveries in the {siteConfig.primaryArea}. Available solo or
                  with a small crew, with support for larger local and cross-country moves.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#quote"
                    className="focus-ring rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition hover:bg-accentSoft"
                  >
                    Get a Quote
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="focus-ring rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Email Dave
                  </a>
                </div>
              </div>

              <div className="surface-card animate-float motion-reduce:animate-none">
                <HeroArtwork />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="container-shell py-20">
          <p className="section-kicker">Services</p>
          <h2 className="section-title mt-3">Focused moving and delivery support</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service) => (
              <article key={service.title} className="surface-card">
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist/90">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="border-y border-white/10 bg-white/[0.02] py-20">
          <div className="container-shell grid gap-8 lg:grid-cols-2">
            <div>
              <p className="section-kicker">How pricing works</p>
              <h2 className="section-title mt-3">Simple structure, clear quote options</h2>
            </div>
            <div className="space-y-4">
              <div className="surface-card">
                <h3 className="text-base font-semibold text-white">Smaller local jobs</h3>
                <p className="mt-2 text-sm text-mist/90">Billed at an hourly rate for straightforward local work.</p>
              </div>
              <div className="surface-card">
                <h3 className="text-base font-semibold text-white">Larger jobs</h3>
                <p className="mt-2 text-sm text-mist/90">
                  Flat-rate quotes can be provided for larger move scopes.
                </p>
              </div>
              <p className="text-sm text-mist/80">
                Email project details to{' '}
                <a className="focus-ring underline decoration-accent/70 underline-offset-4" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>{' '}
                for a quote.
              </p>
            </div>
          </div>
        </section>

        <SmartToolsSuite email={siteConfig.email} />

        <section id="about" className="container-shell py-20">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="section-kicker">About / Experience</p>
              <h2 className="section-title mt-3">Built on practical experience and local knowledge</h2>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-mist/90 md:text-base">
                imovethings is led by an owner with {siteConfig.ownerExperienceYears} years of experience, focused on
                thoughtful, dependable moving support across the {siteConfig.primaryArea}. Job setup stays flexible:
                solo when that is the right fit, or a small crew when scope requires more hands.
              </p>
            </div>
            <aside className="surface-card">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-mist/70">Experience</dt>
                  <dd className="mt-1 text-lg font-semibold text-white">20 years (owner)</dd>
                </div>
                <div>
                  <dt className="text-mist/70">Primary focus</dt>
                  <dd className="mt-1 text-white">Light local moves and local deliveries</dd>
                </div>
                <div>
                  <dt className="text-mist/70">Coverage</dt>
                  <dd className="mt-1 text-white">Greater Los Angeles area, plus larger local and cross-country jobs</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="service-area" className="border-y border-white/10 bg-white/[0.02] py-20">
          <div className="container-shell grid gap-10 lg:grid-cols-2">
            <div>
              <p className="section-kicker">Service area</p>
              <h2 className="section-title mt-3">Greater Los Angeles area and beyond for larger jobs</h2>
              <p className="mt-6 text-sm leading-relaxed text-mist/90 md:text-base">
                Core work is in the greater Los Angeles area for local moves and deliveries. For larger projects,
                imovethings can also support local and cross-country moves.
              </p>
            </div>
            <div className="surface-card">
              <RouteArtwork />
            </div>
          </div>
        </section>

        <section id="faq" className="container-shell py-20">
          <p className="section-kicker">FAQ</p>
          <h2 className="section-title mt-3">Common questions</h2>
          <div className="mt-8 space-y-4">
            {siteConfig.faqs.map((item) => (
              <details key={item.q} className="surface-card group">
                <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold text-white">
                  {item.q}
                  <span className="text-accentSoft transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-mist/90">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="quote" className="border-t border-white/10 bg-gradient-to-b from-ink to-slate py-20">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-kicker">Quote / Contact</p>
              <h2 className="section-title mt-3">Tell us about your move</h2>
              <p className="mt-6 text-sm leading-relaxed text-mist/90 md:text-base">
                Share a few details and we’ll route your request by email. You can also email Dave directly at{' '}
                <a className="focus-ring underline decoration-accent/70 underline-offset-4" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>

            <form className="surface-card space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <FormField
                  label="Name"
                  name="name"
                  value={formState.name}
                  error={errors.name}
                  onChange={(value) => setFormState((prev) => ({ ...prev, name: value }))}
                />
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={formState.email}
                  error={errors.email}
                  onChange={(value) => setFormState((prev) => ({ ...prev, email: value }))}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <SelectField
                  label="Move type"
                  name="moveType"
                  value={formState.moveType}
                  error={errors.moveType}
                  options={['Light local move', 'Local delivery', 'Larger local move', 'Cross-country move']}
                  onChange={(value) => setFormState((prev) => ({ ...prev, moveType: value }))}
                />
                <SelectField
                  label="Move size"
                  name="moveSize"
                  value={formState.moveSize}
                  error={errors.moveSize}
                  options={['Small', 'Medium', 'Large', 'Not sure yet']}
                  onChange={(value) => setFormState((prev) => ({ ...prev, moveSize: value }))}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <FormField
                  label="From location"
                  name="fromLocation"
                  value={formState.fromLocation}
                  error={errors.fromLocation}
                  onChange={(value) => setFormState((prev) => ({ ...prev, fromLocation: value }))}
                />
                <FormField
                  label="To location"
                  name="toLocation"
                  value={formState.toLocation}
                  error={errors.toLocation}
                  onChange={(value) => setFormState((prev) => ({ ...prev, toLocation: value }))}
                />
              </div>

              <FormField
                label="Desired date"
                name="desiredDate"
                type="date"
                value={formState.desiredDate}
                error={errors.desiredDate}
                onChange={(value) => setFormState((prev) => ({ ...prev, desiredDate: value }))}
              />

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  value={formState.message}
                  onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                  className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-mist/45"
                  placeholder="Tell us about timing, access, and anything important for your move."
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1 text-xs text-rose-300">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  value={formState.companyWebsite}
                  onChange={(e) => setFormState((prev) => ({ ...prev, companyWebsite: e.target.value }))}
                  autoComplete="off"
                  tabIndex={-1}
                />
              </div>

              <button
                type="submit"
                className="focus-ring w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accentSoft"
              >
                Send Quote Request
              </button>

              {submitMessage ? (
                <p
                  aria-live="polite"
                  className={`text-sm ${submitState === 'error' ? 'text-rose-300' : 'text-emerald-300'}`}
                >
                  {submitMessage}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-ink py-10">
        <div className="container-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">{siteConfig.companyName}</p>
            <a href={`mailto:${siteConfig.email}`} className="focus-ring mt-1 inline-block text-sm text-mist/90 hover:text-white">
              {siteConfig.email}
            </a>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm text-mist/80">
            {siteConfig.nav.map((item) => (
              <a key={item.href} className="focus-ring hover:text-white" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="container-shell mt-6 text-xs text-mist/60">© {currentYear} {siteConfig.companyName}. All rights reserved.</p>
      </footer>
    </div>
  )
}

type BaseFieldProps = {
  label: string
  name: string
  value: string
  error?: string
  onChange: (value: string) => void
}

function FormField({ label, name, value, onChange, error, type = 'text' }: BaseFieldProps & { type?: string }) {
  const describedById = error ? `${name}-error` : undefined

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        required
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedById}
        className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-mist/45"
      />
      {error ? (
        <p id={describedById} className="mt-1 text-xs text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function SelectField({ label, name, value, onChange, options, error }: BaseFieldProps & { options: string[] }) {
  const describedById = error ? `${name}-error` : undefined

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        required
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedById}
        className="focus-ring w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-sm text-white"
      >
        <option value="">Select one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <p id={describedById} className="mt-1 text-xs text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function HeroArtwork() {
  return (
    <svg viewBox="0 0 540 420" role="img" aria-label="Abstract route and logistics visual" className="h-auto w-full">
      <defs>
        <linearGradient id="line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="1" />
          <stop offset="100%" stopColor="#c7d2fe" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="540" height="420" rx="28" fill="rgba(17,24,39,0.55)" />
      <path d="M40 320 C 120 250, 180 290, 260 210 S 400 150, 500 80" fill="none" stroke="url(#line)" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 280 C 140 210, 220 250, 300 170 S 420 110, 500 50" fill="none" stroke="rgba(199,210,254,0.45)" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 8" />
      <circle cx="40" cy="320" r="10" fill="#818cf8" />
      <circle cx="260" cy="210" r="10" fill="#a5b4fc" />
      <circle cx="500" cy="80" r="10" fill="#c7d2fe" />
      <rect x="75" y="58" width="108" height="62" rx="14" fill="rgba(129,140,248,0.2)" />
      <rect x="210" y="90" width="148" height="84" rx="16" fill="rgba(226,232,240,0.09)" />
      <rect x="370" y="190" width="112" height="68" rx="14" fill="rgba(129,140,248,0.2)" />
      <rect x="90" y="210" width="132" height="76" rx="16" fill="rgba(226,232,240,0.09)" />
    </svg>
  )
}

function RouteArtwork() {
  return (
    <svg viewBox="0 0 560 300" role="img" aria-label="Abstract service route map" className="h-auto w-full">
      <rect width="560" height="300" rx="20" fill="rgba(15,23,42,0.6)" />
      <path d="M40 245 C 100 190, 180 190, 240 145 C 300 100, 390 110, 520 52" fill="none" stroke="#818cf8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="245" r="8" fill="#c7d2fe" />
      <circle cx="240" cy="145" r="8" fill="#a5b4fc" />
      <circle cx="520" cy="52" r="8" fill="#818cf8" />
      <path d="M60 248 h150" stroke="rgba(226,232,240,0.3)" strokeDasharray="6 6" />
      <path d="M250 145 h170" stroke="rgba(226,232,240,0.3)" strokeDasharray="6 6" />
      <rect x="360" y="190" width="140" height="68" rx="14" fill="rgba(129,140,248,0.18)" />
      <rect x="100" y="44" width="170" height="70" rx="14" fill="rgba(226,232,240,0.08)" />
    </svg>
  )
}

export default App
