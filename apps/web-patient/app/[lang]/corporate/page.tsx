import { getApiUrl, getDemoAppUrls, getMobilePreviewUrl } from '@therapy-sculpt/ui-kit';

const { clinician, admin } = getDemoAppUrls();
const mobilePreviewUrl = getMobilePreviewUrl();
const demoSummaryUrl = `${getApiUrl()}/demo/summary`;

const products = [
  { name: 'TherapySculpt Prevent', description: 'A preventive healthspan workspace that connects psychometric screening with optional autonomic, sleep, and metabolic context.', href: '/en/screeners', action: 'Explore Prevent' },
  { name: 'TherapySculpt CrisisGuard', description: 'Deterministic regional crisis routing and Stanley-Brown safety planning when acute risk signals are detected.', href: '/en/safety-plan', action: 'Review Safety Planning' },
  { name: 'TherapySculpt Clinical', description: 'Stepped-care triage, physical-mental comorbidity briefs, SOAP documentation, and consent-gated FHIR R4 export.', href: `${clinician}/en/comorbidity-brief`, action: 'Open Clinical Workstation' },
  { name: 'TherapySculpt Trust', description: 'Consent-tier governance, employer/HR/insurer restrictions, audit-chain verification, and health-equity monitoring.', href: `${admin}/en/audit-ledger`, action: 'Inspect Governance' },
];

const audiences = [
  { title: 'Digital health & care providers', text: 'Offer patients an approachable self-check and a clear route to human support, without replacing clinical judgment.' },
  { title: 'Primary care & family medicine', text: 'See mental-health trends beside sleep, autonomic, and metabolic context before a consultation.' },
  { title: 'Health systems & public programs', text: 'Demonstrate stepped-care navigation, regional emergency options, and a standards-oriented data handoff.' },
  { title: 'Enterprise wellbeing programs', text: 'Support preventive wellbeing while keeping individual clinical records away from employers, HR, and insurers.' },
];

export default async function CorporateWebsite({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === 'ar' ? 'ar' : 'en';
  const localizedProducts = products.map((product) => ({
    ...product,
    href: product.href.replaceAll('/en/', `/${locale}/`),
  }));
  return (
    <main className="demo-page">
      <section className="demo-hero">
        <span className="demo-eyebrow">TherapySculpt for organizations</span>
        <h1>
          Preventive health infrastructure for the next generation of care.
        </h1>
        <p>
          A modular platform for wellbeing screening, healthspan intelligence,
          crisis navigation, clinical collaboration, and privacy-first
          governance. Built to support—not replace—qualified healthcare
          professionals.
        </p>
        <div className="demo-actions">
          <a
            className="demo-button"
            href={`/${locale}/demo-journey`}
          >
            Explore the live demo
          </a>
          <a
            className="demo-button secondary"
            href="#products"
          >
            View product suite
          </a>
        </div>
      </section>

      <section
        style={{ marginTop: 32 }}
        id="products"
      >
        <h2>One platform. Four connected product modules.</h2>
        <p className="demo-story">
          Choose the workflows that match your care model. The demo uses
          synthetic records so your team can evaluate the experience without
          sharing protected health information.
        </p>
        <div className="demo-grid">
          {localizedProducts.map((product) => (
            <article
              className="demo-card"
              key={product.name}
            >
              <span className="demo-badge">{product.name}</span>
              <p>{product.description}</p>
              <a
                className="demo-button secondary"
                href={product.href}
              >
                {product.action} →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>Designed for organizations that need more than a wellness quiz.</h2>
        <div className="demo-grid">
          {audiences.map((audience) => (
            <article
              className="demo-card"
              key={audience.title}
            >
              <h3>{audience.title}</h3>
              <p>{audience.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>See the complete workflow with 100 synthetic users.</h2>
        <p className="demo-story">
          Our evaluation dataset contains 96 synthetic patients and four
          staff/governance accounts, with 24 patients in each care tier, consent
          states, assessments, encounters, and 193 audit events. Use it to test
          search, filtering, triage, consent, and audit behavior.
        </p>
        <div className="demo-grid">
          <a
            className="demo-card"
            href={`/${locale}/screeners?demo=PATIENT`}
          >
            <h3>Patient experience</h3>
            <p>
              Screening, resilience guidance, calm-mind tools, and regional
              crisis support.
            </p>
            <strong>Open Patient App →</strong>
          </a>
          <a
            className="demo-card"
            href={`${clinician}/${locale}/triage-board?demo=TRIAGE_NURSE`}
          >
            <h3>96-patient triage queue</h3>
            <p>
              Search, filter by care tier, and inspect individual SLA and
              consent states.
            </p>
            <strong>Open Clinician Workstation →</strong>
          </a>
          <a
            className="demo-card"
            href={`${admin}/${locale}/audit-ledger?demo=AUDITOR`}
          >
            <h3>193-event governance ledger</h3>
            <p>
              Filter synthetic consent, crisis, and employer-block events, then
              verify the hash chain.
            </p>
            <strong>Open Governance Admin →</strong>
          </a>
        </div>
        <div className="demo-actions">
          <a
            className="demo-button"
            href={`/${locale}/demo-journey`}
          >
            Follow the six-step jury guide
          </a>
          <a
            className="demo-button secondary"
            href={mobilePreviewUrl}
          >
            Open mobile patient preview
          </a>
          <a
            className="demo-button secondary"
            href={demoSummaryUrl}
          >
            View demo data summary
          </a>
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>Technology your clinical and governance teams can inspect.</h2>
        <div className="demo-grid">
          <article className="demo-card">
            <h3>Deterministic clinical core</h3>
            <p>
              PHQ-9, GAD-7, SCOFF, crisis detection, and healthspan calculations
              are pure TypeScript. No LLM assigns clinical scores or diagnoses.
            </p>
          </article>
          <article className="demo-card">
            <h3>Consent-first interoperability</h3>
            <p>
              FHIR R4 document bundles include composition, questionnaire
              responses, observations, care plans, and consent. Tier-C consent
              gates exports.
            </p>
          </article>
          <article className="demo-card">
            <h3>Deployable demo architecture</h3>
            <p>
              PostgreSQL/Prisma, Fastify, Next.js, Expo mobile companion, and
              offline deterministic fallback. Docker seeding makes local
              evaluation repeatable.
            </p>
          </article>
        </div>
        <p
          className="demo-note"
          style={{ marginTop: 24 }}
        >
          Evaluation notice: this is a hackathon/demo implementation, not a
          certified medical device, production EMR, or live ABDM/HIE
          integration. Real-world deployment requires clinical, legal, privacy,
          security, and local regulatory review.
        </p>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>Jury Review & Evaluator Guide</h2>
        <p className="demo-story">
          A six-step presentation path for the TiE Global Summit 2036
          evaluators, covering the complete patient-to-clinician-to-governance
          journey.
        </p>
        <div className="demo-grid">
          <a
            className="demo-card"
            href={`/${locale}/demo-journey`}
          >
            <h3>Six-step demo script</h3>
            <p>
              Consumer wellbeing → safety intervention → triage alert → stepped
              clinical care → comorbidity brief → statutory governance.
            </p>
            <strong>Open Jury Guide →</strong>
          </a>
          <a
            className="demo-card"
            href={`/${locale}/screeners?demo=PATIENT`}
          >
            <h3>Patient Persona — Score 54.2 (Tier 3)</h3>
            <p>
              Tier 3 moderate-risk patient with synthetic PHQ-9, GAD-7, and
              healthspan data.
            </p>
            <strong>Start Patient Demo →</strong>
          </a>
          <a
            className="demo-card"
            href={`${clinician}/${locale}/triage-board?demo=TRIAGE_NURSE`}
          >
            <h3>Triage Nurse Persona</h3>
            <p>
              Active Tier 4 crisis alert with 15-minute SLA timer and 96-patient
              queue.
            </p>
            <strong>Open Triage Board →</strong>
          </a>
          <a
            className="demo-card"
            href={`${admin}/${locale}/audit-ledger?demo=AUDITOR`}
          >
            <h3>Auditor Persona</h3>
            <p>
              25-year SHA-256 tamper-evident audit ledger with cryptographic
              verification badges.
            </p>
            <strong>Open Audit Ledger →</strong>
          </a>
        </div>
      </section>
    </main>
  );
}
