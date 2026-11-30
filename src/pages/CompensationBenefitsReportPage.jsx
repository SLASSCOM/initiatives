import Header from '../components/Header'
import Footer from '../components/Footer'
import content from '../content/compBenSurvey2026.json'
import { hrefFor, linkHandler, useDocumentTitle } from '../router'

const asset = (src) => `${import.meta.env.BASE_URL}${src}`
const pad = (n) => String(n).padStart(2, '0')

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'scope', label: 'Scope & objectives' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'whats-new', label: 'What’s new' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'reports', label: 'Reports' },
  { id: 'availability', label: 'Availability' },
  { id: 'register', label: 'Get the report' },
]

/* ─── Icons ─── */
const icons = {
  target: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0-4a5 5 0 100-10 5 5 0 000 10zm0-4a1 1 0 100-2 1 1 0 000 2z" />
  ),
  lock: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V7.5a4.5 4.5 0 10-9 0v3m-.75 11h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
  ),
  chart: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7.5 15l3.75-3.75 3 3L19.5 9m0 0h-3.75M19.5 9v3.75" />
  ),
  check: <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />,
  cross: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />,
  arrowLeft: <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />,
  arrowRight: <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />,
  mail: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  ),
  phone: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  ),
}

function Icon({ name, className = 'w-5 h-5', strokeWidth = 1.75 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

/* ─── Layout helpers ─── */
function Section({ id, title, eyebrow, children, className = '', dark = false }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-12 sm:py-16 ${className}`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <p className={`text-[11px] font-bold uppercase tracking-[0.14em] mb-2 ${dark ? 'text-white/60' : 'text-hr-forum'}`}>
            {eyebrow}
          </p>
        )}
        <h2
          id={`${id}-title`}
          className={`font-heading font-bold text-2xl sm:text-3xl leading-tight mb-8 sm:mb-10 ${dark ? 'text-white' : 'text-brand-blue'}`}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function SubHeading({ children }) {
  return <h3 className="font-heading text-brand-blue font-bold text-lg sm:text-xl mb-5">{children}</h3>
}

function NumberBadge({ n, className = '' }) {
  return (
    <span className={`font-heading font-extrabold text-2xl leading-none text-hr-forum tabular-nums ${className}`}>
      {pad(n)}
    </span>
  )
}

/* ─── Sections ─── */
function Hero() {
  const { hero } = content
  return (
    <section className="report-hero relative overflow-hidden text-white">
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 sm:mb-12">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/60">
            <li>
              <a href={hrefFor()} onClick={linkHandler('')} className="hover:text-white hover:underline transition-colors">
                Initiatives
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white/90 font-medium">
              Compensation &amp; Benefits Survey &amp; Report
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-10 lg:gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white/70 mb-4">{hero.eyebrow}</p>
            <h1 className="font-heading font-extrabold leading-[1.05] text-4xl sm:text-5xl lg:text-6xl">
              {hero.titleLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <span className="block text-report-accent mt-1">{hero.year}</span>
            </h1>
            <p className="mt-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold">
              {hero.edition}
            </p>

            <div className="mt-8">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/50 mb-2">{hero.partnerLabel}</p>
              <img src={asset('compensation-benefits-report/deloitte-logo-white.png')} alt="Deloitte" width="400" height="95" className="h-7 sm:h-8 w-auto" />
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#register"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-blue shadow-sm hover:bg-white/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Secure your copy
                <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2.25} />
              </a>
              <a
                href="#reports"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore the reports
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src={asset(hero.cover.src)}
              alt={hero.cover.alt}
              width={hero.cover.width}
              height={hero.cover.height}
              fetchPriority="high"
              className="report-cover w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] h-auto rounded-md"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionNav() {
  return (
    <nav aria-label="On this page" className="border-b border-border-subtle bg-bg-card">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex gap-1 overflow-x-auto py-2.5 -mx-1 px-1 [scrollbar-width:none]">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex rounded-full px-3 py-1.5 text-xs sm:text-[13px] font-semibold text-text-secondary hover:text-brand-blue hover:bg-bg-primary transition-colors focus-visible:outline-2 focus-visible:outline-brand-blue"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

function Overview() {
  const { understanding, partners } = content
  return (
    <Section id="overview" title={understanding.title} eyebrow="About the survey">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {understanding.items.map((item) => (
          <div key={item.text} className="report-card p-6">
            <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-hr-forum/10 text-hr-forum mb-4">
              <Icon name={item.icon} className="w-6 h-6" />
            </span>
            <p className="text-text-primary text-[15px] leading-relaxed">
              {item.lead && <strong className="font-heading font-bold text-brand-blue">{item.lead} </strong>}
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
        {partners.map((p) => (
          <div key={p.name} className="rounded-2xl bg-brand-blue p-6 sm:p-7 text-white flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="shrink-0 sm:w-36">
              <img src={asset(p.logo)} alt={p.name} loading="lazy" className="h-7 sm:h-8 w-auto" />
            </div>
            <div className="sm:border-l sm:border-white/15 sm:pl-5">
              <p className="text-xs text-white/60">{p.prefix}</p>
              <p className="font-heading font-bold text-lg leading-snug">{p.role}</p>
              <p className="mt-1.5 text-sm text-white/75 leading-relaxed">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ScopeObjectives() {
  const s = content.scopeObjectives
  return (
    <Section id="scope" title={s.title} className="bg-bg-card border-y border-border-subtle">
      <div className="grid gap-8 lg:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <SubHeading>{s.scopeTitle}</SubHeading>
          <ul className="space-y-3">
            {s.scope.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl bg-bg-primary border border-border-subtle/70 p-4">
                <span className="mt-0.5 shrink-0 inline-flex w-6 h-6 items-center justify-center rounded-full bg-brand-blue text-white">
                  <Icon name="check" className="w-3.5 h-3.5" strokeWidth={3} />
                </span>
                <span className="text-sm sm:text-[15px] leading-relaxed text-text-primary">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SubHeading>{s.objectivesTitle}</SubHeading>
          <ol className="grid gap-4 sm:grid-cols-2">
            {s.objectives.map((item, i) => (
              <li key={item} className="report-card p-5">
                <NumberBadge n={i + 1} />
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-text-primary">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

function Methodology() {
  const m = content.methodology
  return (
    <Section id="methodology" title={m.title}>
      <ol className="report-timeline grid gap-0 lg:gap-5 lg:grid-cols-5">
        {m.steps.map((step, i) => (
          <li key={step.title} className="report-timeline-step relative pl-14 pb-8 lg:pl-0 lg:pb-0 lg:pt-14">
            <span className="report-timeline-dot absolute left-0 top-0 inline-flex w-10 h-10 items-center justify-center rounded-full bg-brand-blue text-white font-heading font-bold text-sm tabular-nums">
              {pad(i + 1)}
            </span>
            <p className="text-xs font-bold tracking-wider text-hr-forum">{step.date}</p>
            <h3 className="font-heading font-bold text-brand-blue text-base mt-1">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function WhatsNew() {
  const w = content.whatsNew
  return (
    <Section id="whats-new" title={w.title} eyebrow="2026 edition" dark className="report-hero text-white">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {w.items.map((item, i) => (
          <li key={item} className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 sm:p-6 flex gap-4">
            <span className="font-heading font-extrabold text-2xl leading-none text-report-accent tabular-nums">{pad(i + 1)}</span>
            <p className="text-[15px] leading-relaxed text-white/90">{item}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Coverage() {
  const { coverage } = content
  const { keyPoints, otherInsights, quantitative } = coverage
  return (
    <Section id="coverage" title={coverage.title} eyebrow="What the report covers">
      {/* Key points */}
      <SubHeading>{keyPoints.title}</SubHeading>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {keyPoints.items.map((item, i) => {
          const span = item.breakdown
            ? 'lg:col-span-4'
            : i === keyPoints.items.length - 1
              ? 'sm:col-span-2 lg:col-span-2'
              : 'lg:col-span-2'
          return (
            <li key={i} className={`report-card p-5 sm:p-6 ${span}`}>
              <NumberBadge n={i + 1} />
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-text-primary">
                {item.highlight && <strong className="font-heading font-bold text-brand-blue">{item.highlight} </strong>}
                {item.text}
              </p>
              {item.breakdown && (
                <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                  {item.breakdown.map((b) => (
                    <div key={b.label} className="rounded-xl bg-bg-primary border border-border-subtle/70 p-2.5 sm:p-4 text-center">
                      <dd className="font-heading font-extrabold text-xl sm:text-3xl text-brand-blue tabular-nums">{b.value}</dd>
                      <dt className="mt-1 text-[11px] sm:text-xs leading-snug text-text-secondary">{b.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          )
        })}
      </ol>

      {/* Other insights */}
      <div className="mt-12">
        <SubHeading>{otherInsights.title}</SubHeading>
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {otherInsights.groups.map((g) => (
            <div key={g.title} className="report-card overflow-hidden">
              <h4 className="font-heading font-bold text-white bg-brand-blue-light px-5 py-3 text-[15px]">{g.title}</h4>
              <ul className="p-5 space-y-2.5">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-text-primary">
                    <span className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-hr-forum shrink-0" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Quantitative */}
      <div className="mt-12">
        <SubHeading>{quantitative.title}</SubHeading>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quantitative.items.map((item, i) => (
            <li key={item.text} className="report-card p-5">
              <NumberBadge n={i + 1} />
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-text-primary font-medium">{item.text}</p>
              {item.list && (
                <ul className="mt-2.5 space-y-1.5">
                  {item.list.map((li) => (
                    <li key={li} className="flex gap-2 text-sm text-text-secondary">
                      <span className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-brand-blue-light/50 shrink-0" aria-hidden="true" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function ReportCard({ report }) {
  return (
    <article id={`report-${report.id}`} className="report-card overflow-hidden scroll-mt-24">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Visuals */}
        <div className="report-visuals bg-bg-primary border-b border-border-subtle lg:border-b-0 lg:border-r p-5 sm:p-8 flex items-center justify-center">
          <div className="report-pages" data-count={report.images.length}>
            {report.images.map((img) => (
              <img
                key={img.src}
                src={asset(img.src)}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                className="report-page rounded-md border border-border-subtle bg-white"
              />
            ))}
          </div>
        </div>

        {/* Text */}
        <div className="p-6 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-hr-forum">{report.number}</p>
          <h3 className="font-heading font-bold text-brand-blue text-xl sm:text-2xl mt-1">{report.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-text-primary">{report.intro}</p>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-text-secondary">This includes:</p>
          <ol className="mt-3 space-y-3">
            {report.includes.map((inc, i) => (
              <li key={inc} className="flex gap-3">
                <span className="shrink-0 inline-flex w-7 h-7 items-center justify-center rounded-lg bg-brand-blue/[0.07] font-heading text-xs font-bold text-brand-blue tabular-nums">
                  {pad(i + 1)}
                </span>
                <span className="text-sm leading-relaxed text-text-primary pt-1">{inc}</span>
              </li>
            ))}
          </ol>
          {report.footnote && <p className="mt-5 text-xs italic text-text-secondary">{report.footnote}</p>}
        </div>
      </div>
    </article>
  )
}

function Reports() {
  const r = content.reports
  return (
    <Section id="reports" title={r.title} eyebrow="Report options" className="bg-bg-card border-y border-border-subtle">
      <div className="space-y-6 sm:space-y-8">
        {r.items.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </Section>
  )
}

function Mark({ yes, label }) {
  return yes ? (
    <span className="inline-flex w-7 h-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
      <Icon name="check" className="w-4 h-4" strokeWidth={3} />
      <span className="sr-only">{label}: Yes</span>
    </span>
  ) : (
    <span className="inline-flex w-7 h-7 items-center justify-center rounded-full bg-rose-50 text-rose-500">
      <Icon name="cross" className="w-4 h-4" strokeWidth={3} />
      <span className="sr-only">{label}: No</span>
    </span>
  )
}

function Availability() {
  const a = content.availability
  const [, colParticipants, colNon, colAvail] = a.columns
  return (
    <Section id="availability" title={a.title}>
      <div className="availability-wrap report-card" role="region" aria-labelledby="availability-title" tabIndex={0}>
        <table
          className="availability-table w-full text-sm"
          style={{ '--label-2': `"${colParticipants}"`, '--label-3': `"${colNon}"`, '--label-4': `"${colAvail}"` }}
        >
          <thead>
            <tr>
              {a.columns.map((c) => (
                <th key={c} scope="col">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {a.rows.map((row) => (
              <tr key={row.report}>
                <th scope="row">{row.report}</th>
                <td><Mark yes={row.participants} label={colParticipants} /></td>
                <td><Mark yes={row.nonParticipants} label={colNon} /></td>
                <td>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    row.availability === 'FOC' ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-blue/[0.07] text-brand-blue'
                  }`}>
                    {row.availability}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

function Register() {
  const c = content.contact
  return (
    <section id="register" aria-labelledby="register-title" className="scroll-mt-24 pb-12 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="report-hero rounded-3xl text-white overflow-hidden">
          <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.8fr)] items-center p-6 sm:p-10">
            <a
              href={c.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="justify-self-center lg:justify-self-start rounded-2xl bg-white p-3 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <img src={asset(c.qr.src)} alt={c.qr.alt} width={c.qr.width} height={c.qr.height} loading="lazy" className="w-36 h-36 sm:w-44 sm:h-44" />
            </a>
            <div className="text-center lg:text-left">
              <h2 id="register-title" className="font-heading font-bold text-xl sm:text-2xl leading-snug">{c.cta}</h2>
              <a
                href={c.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-blue hover:bg-white/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Register now
                <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2.25} />
              </a>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/60">{c.inquiriesLabel}</p>
              <p className="mt-2 font-heading font-bold text-lg">{c.person.name}</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href={`mailto:${c.person.email}`} className="inline-flex items-center gap-2 text-white/85 hover:text-white hover:underline">
                    <Icon name="mail" className="w-4 h-4 shrink-0" />
                    {c.person.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${c.person.phone}`} className="inline-flex items-center gap-2 text-white/85 hover:text-white hover:underline">
                    <Icon name="phone" className="w-4 h-4 shrink-0" />
                    {c.person.phone}
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-xs text-white/50">Or</p>
              <a href={`mailto:${c.alternateEmail}`} className="mt-1 inline-flex items-center gap-2 text-sm text-white/85 hover:text-white hover:underline">
                <Icon name="mail" className="w-4 h-4 shrink-0" />
                {c.alternateEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Disclaimer() {
  const d = content.disclaimer
  return (
    <section aria-label="Disclaimer" className="pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="report-card p-6 sm:p-8 space-y-6">
          <div>
            <div className="inline-flex items-center rounded-lg bg-brand-blue px-3.5 py-2 mb-3">
              <img src={asset('slasscom-logo-WHITE--1536x294.webp')} alt="SLASSCOM" loading="lazy" className="h-5 w-auto" />
            </div>
            <p className="text-xs leading-relaxed text-text-secondary">{d.slasscom}</p>
          </div>

          <div className="border-t border-border-subtle pt-6">
            <div className="inline-flex items-center rounded-lg bg-brand-blue px-3.5 py-2 mb-3">
              <img src={asset('compensation-benefits-report/deloitte-logo-white.png')} alt="Deloitte" width="400" height="95" loading="lazy" className="h-5 w-auto" />
            </div>
            <div className="space-y-2.5 text-xs leading-relaxed text-text-secondary">
              {d.deloitte.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Page ─── */
export default function CompensationBenefitsReportPage() {
  useDocumentTitle(`${content.meta.title} | SLASSCOM Initiatives`)

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <Header>
        <a
          href={hrefFor()}
          onClick={linkHandler('')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Icon name="arrowLeft" className="w-3.5 h-3.5" strokeWidth={2.5} />
          <span className="hidden sm:inline">All initiatives</span>
          <span className="sm:hidden">Back</span>
        </a>
      </Header>

      <main className="flex-1">
        <Hero />
        <SectionNav />
        <Overview />
        <ScopeObjectives />
        <Methodology />
        <WhatsNew />
        <Coverage />
        <Reports />
        <Availability />
        <Register />
        <Disclaimer />
      </main>

      <Footer />
    </div>
  )
}
