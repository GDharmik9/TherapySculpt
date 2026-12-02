import { getDemoAppUrls } from '@therapy-sculpt/ui-kit';

const { clinician, admin } = getDemoAppUrls();

const steps = [
  { title: 'Start with the patient', body: 'Open the interactive PHQ-9 or GAD-7 screener. Complete the questions, then review the non-diagnostic explanation and preventive healthspan index.', href: '/en/screeners?demo=PATIENT', action: 'Open Patient Screener' },
  { title: 'Explore preventive resilience', body: 'Optionally enter metabolic context or load the explicitly synthetic seven-day dataset. See how autonomic, psychometric, and metabolic signals change the healthspan result and confidence.', href: '/en/screeners?demo=PATIENT', action: 'Try Healthspan Inputs' },
  { title: 'Demonstrate crisis precedence', body: 'In PHQ-9, answer Question 9 above zero. The deterministic Gate 2 lock appears immediately with regional emergency calling and Stanley-Brown Step 6. No AI or network call is required.', href: '/en/screeners?demo=PATIENT', action: 'Review Crisis Flow' },
  { title: 'Hand off to the triage nurse', body: 'View the four-tier queue, live per-alert 15 min SLA countdowns, acknowledgment state, and the safety-plan dialog. All patients are synthetic demo cases.', href: `${clinician}/en/triage-board?demo=TRIAGE_NURSE`, action: 'Open Nurse Station' },
  { title: 'Review the family GP brief', body: 'Inspect the healthspan breakdown, synthetic glucose/anxiety chart, and HRV/RHR Z-scores. Then preview, copy, or download the consent-gated FHIR R4 document bundle.', href: `${clinician}/en/comorbidity-brief?demo=PRIMARY_CARE_GP`, action: 'Open GP Comorbidity Brief' },
  { title: 'Verify privacy and governance', body: 'Filter the synthetic audit ledger, inspect hash links, and select Verify Chain Integrity to run actual SHA-256 verification in the browser.', href: `${admin}/en/audit-ledger?demo=AUDITOR`, action: 'Open Audit Ledger' },
];

export default async function DemoJourney({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === 'ar' ? 'ar' : 'en';
  const localizedSteps = steps.map((step) => ({
    ...step,
    href: step.href.replaceAll('/en/', `/${locale}/`),
  }));
  return (
    <main className="demo-page">
      <section className="demo-hero">
        <span className="demo-eyebrow">
          TiE Global Summit · Health, Longevity & Biotechnology
        </span>
        <h1>From a wellbeing check to safer, connected care.</h1>
        <p>
          TherapySculpt combines deterministic mental-health screening,
          preventive healthspan signals, immediate crisis routing, clinician
          decision support, and verifiable privacy governance.
        </p>
        <div className="demo-actions">
          <a
            className="demo-button"
            href={`/${locale}/screeners?demo=PATIENT`}
          >
            Start the Patient Journey
          </a>
          <a
            className="demo-button secondary"
            href="#journey-steps"
          >
            View the Jury Script
          </a>
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>The problem we are demonstrating</h2>
        <p className="demo-story">
          Stress, sleep disruption, autonomic changes, and cardiometabolic risk
          are often reviewed in separate systems. TherapySculpt presents them
          together while preserving a clear distinction between wellbeing
          screening, clinician judgment, and emergency support.
        </p>
        <div className="demo-grid">
          <article className="demo-card">
            <h3>Deterministic, not AI-scored</h3>
            <p>
              PHQ-9, GAD-7, SCOFF, crisis detection, and healthspan calculations
              run as pure TypeScript—not an LLM making clinical decisions.
            </p>
          </article>
          <article className="demo-card">
            <h3>Preventive healthspan</h3>
            <p>
              Combines psychometric load, optional seven-day RHR/HRV/sleep
              streams, and metabolic context with signal-confidence reporting.
            </p>
          </article>
          <article className="demo-card">
            <h3>Consent and interoperability</h3>
            <p>
              Tiered consent, employer/HR restrictions, SHA-256 audit links, and
              a FHIR R4 document bundle make the governance story tangible.
            </p>
          </article>
        </div>
      </section>

      <section
        style={{ marginTop: 36 }}
        id="journey-steps"
      >
        <h2>Six-step jury walkthrough</h2>
        <ol className="demo-steps">
          {localizedSteps.map((step) => (
            <li key={step.title}>
              <h3 style={{ marginTop: 0 }}>{step.title}</h3>
              <p style={{ lineHeight: 1.7 }}>{step.body}</p>
              <a
                className="demo-button secondary"
                href={step.href}
              >
                {step.action}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>What is actually working in this demo?</h2>
        <div className="demo-grid">
          <article className="demo-card">
            <span className="demo-badge">Implemented</span>
            <h3>Interactive workflows</h3>
            <p>
              Screening, immediate crisis overlay, breathing tools, consent
              toggles, triage timers, GP trends, SOAP draft, FHIR export, and
              real SHA-256 audit verification.
            </p>
          </article>
          <article className="demo-card">
            <span
              className="demo-badge"
              style={{ background: '#fef3c7', color: '#92400e' }}
            >
              Synthetic data
            </span>
            <h3>Evaluator-safe presentation</h3>
            <p>
              Patient cases, wearable histories, fairness metrics, and audit
              events are demo data. No real patient record is required.
            </p>
          </article>
          <article className="demo-card">
            <span
              className="demo-badge"
              style={{ background: '#fee2e2', color: '#991b1b' }}
            >
              Not production integrations
            </span>
            <h3>Honest boundaries</h3>
            <p>
              Camera readings are simulated. No live nurse dispatch, video
              consultation, real ABDM/HIE connection, or production evaluator
              authentication is claimed.
            </p>
          </article>
        </div>
      </section>
      <p
        className="demo-note"
        style={{ marginTop: 24 }}
      >
        For a phone-sized demonstration, use the Patient button in the top
        banner and resize the browser to a mobile viewport. The patient web
        experience is responsive. A separate Expo mobile demo now also exports
        successfully to `apps/mobile-patient/dist-web`; it is a companion shell
        with demo links, not the full clinical application.
      </p>
    </main>
  );
}
