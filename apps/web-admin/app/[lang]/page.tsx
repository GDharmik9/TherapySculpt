export default function AdminHome() {
  return (
    <main className="demo-page">
      <section className="demo-hero">
        <span className="demo-eyebrow">TherapySculpt · Governance Admin</span>
        <h1>Consent, privacy & health equity oversight</h1>
        <p>Review consent tiers, employer-firewall blocks, audit-chain integrity, and health-equity metrics. No individual wellbeing data is available to commercial roles.</p>
        <div className="demo-actions">
          <a className="demo-button" href="/en/audit-ledger">Open Audit Ledger</a>
          <a className="demo-button secondary" href="/en/fairness-kpis">View Fairness KPIs</a>
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>Demo dataset snapshot</h2>
        <p className="demo-story">Synthetic evaluation data: 100 users, 96 patients, 193 audit events, 24 patients per care tier.</p>
        <div className="demo-grid">
          <article className="demo-card">
            <div className="demo-kpi">100</div>
            <h3>Total synthetic users</h3>
            <p>96 patients + 4 staff/governance accounts</p>
          </article>
          <article className="demo-card">
            <div className="demo-kpi">193</div>
            <h3>Audit events</h3>
            <p>SHA-256 tamper-chained, 25-year retention</p>
          </article>
          <article className="demo-card">
            <div className="demo-kpi">24 × 4</div>
            <h3>Patients per tier</h3>
            <p>TIER 1 through TIER 4, evenly distributed</p>
          </article>
          <article className="demo-card">
            <div className="demo-kpi">4</div>
            <h3>Staff personas</h3>
            <p>Triage nurse, Family GP, Auditor, Blocked employer</p>
          </article>
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>Governance actions</h2>
        <div className="demo-grid">
          <a className="demo-card" href="/en/audit-ledger">
            <h3>Audit Ledger</h3>
            <p>Inspect the SHA-256 chained ledger, filter by crisis/consent/employer events, and verify chain integrity.</p>
            <strong>Open Ledger →</strong>
          </a>
          <a className="demo-card" href="/en/fairness-kpis">
            <h3>Fairness KPIs</h3>
            <p>Review screening-to-care conversion, demographic parity, and crisis response SLA metrics.</p>
            <strong>Open Dashboard →</strong>
          </a>
          <a className="demo-card" href="/en/demo-journey">
            <h3>Evaluator Guide</h3>
            <p>Six-step jury presentation path covering the full governance workflow.</p>
            <strong>Open Jury Guide →</strong>
          </a>
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>Data boundaries & compliance</h2>
        <div className="demo-grid">
          <article className="demo-card">
            <h3>Employer / HR firewall</h3>
            <p>Commercial, employer, and insurer roles are blocked with HTTP 403 from individual health records under India DPDP Act 2023 and HIPAA privacy-by-design.</p>
          </article>
          <article className="demo-card">
            <h3>Granular consent tiers</h3>
            <p>Tier A (self-reflection), Tier B (tele-mental health), Tier C (primary care HIE). Consent is revocable with timestamp audit.</p>
          </article>
          <article className="demo-card">
            <h3>25-year WORM audit trail</h3>
            <p>Immutable SHA-256 tamper-chain with actor IDs, timestamps, and cryptographic verification badges.</p>
          </article>
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <p className="demo-note">Evaluation notice: this is a hackathon/demo implementation, not a certified medical device, production EMR, or live ABDM/HIE integration. Real-world deployment requires clinical, legal, privacy, security, and local regulatory review.</p>
      </section>
    </main>
  );
}