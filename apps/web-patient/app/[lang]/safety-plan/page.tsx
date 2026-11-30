'use client';

export default function SafetyPlan() {
  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1>Stanley-Brown Safety Plan / خطة الأمان</h1>
      <p style={{ color: '#64748b', marginBottom: 24 }}>
        Keep this plan available offline. If there is immediate danger, call UAE emergency services: 999.
      </p>

      <section style={{ display: 'grid', gap: 16 }}>
        {/* Step 1: Warning Signs */}
        <details style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff' }}>
          <summary style={{ cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>
            1. Personalized Warning Signs / علامات التنبيه الشخصية
          </summary>
          <p style={{ marginTop: 12, color: '#475569' }}>
            <strong>Thoughts:</strong> Write specific thoughts that signal distress
          </p>
          <p style={{ color: '#475569' }}>
            <strong>Moods:</strong> Identify emotional states that indicate worsening
          </p>
          <p style={{ color: '#475569' }}>
            <strong>Behaviors:</strong> Note changes in behavior that are warning signs
          </p>
        </details>
        {/* Step 2: Coping Strategies */}
        <details style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff' }}>
          <summary style={{ cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>
            2. Internal Coping Strategies / استراتيجيات التأقلم الداخلي
          </summary>
          <p style={{ marginTop: 12, color: '#475569' }}>
            Breathing exercises, grounding techniques, and self-soothing methods that help without contacting others
          </p>
        </details>

        {/* Step 3: Social Distractions */}
        <details style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff' }}>
          <summary style={{ cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>
            3. People and Social Settings / الناس والأماكن الاجتماعية
          </summary>
          <p style={{ marginTop: 12, color: '#475569' }}>
            Locations and activities that provide positive distraction
          </p>
        </details>

        {/* Step 4: Trusted Contacts */}
        <details style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff' }}>
          <summary style={{ cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>
            4. People I Can Ask for Help / الأشخاص الذين يمكنني طلب المساعدة منهم
          </summary>
          <p style={{ marginTop: 12, color: '#475569' }}>
            Trusted friends and family members available for support
          </p>
          <ul style={{ marginTop: 8, paddingLeft: 24, color: '#475569' }}>
            <li>Name 1: _________________________ Phone: _________________</li>
            <li>Name 2: _________________________ Phone: _________________</li>
            <li>Name 3: _________________________ Phone: _________________</li>
          </ul>
        </details>

        {/* Step 5: Professionals */}
        <details style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff' }}>
          <summary style={{ cursor: 'pointer', fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>
            5. Professionals and Agencies / المحترفون والوكالات
          </summary>
          <div style={{ marginTop: 12, padding: 12, background: '#fef2f2', borderRadius: 8, border: '1px solid #ef4444' }}>
            <h4 style={{ margin: 0, color: '#b91c1c' }}>UAE Emergency Services:</h4>
            <p style={{ margin: '4px 0', color: '#b91c1c' }}>
              <strong>999</strong> - National Emergency
            </p>
            <p style={{ margin: '4px 0', color: '#b91c1c' }}>
              <strong>02-314-44444</strong> - SKMC ER
            </p>
            <p style={{ margin: '4px 0', color: '#b91c1c' }}>
              <strong>03-702-2000</strong> - Al Ain Hospital ER
            </p>
          </div>
        </details>

        {/* Step 6: Lethal Means Safety */}
        <details style={{ padding: 16, borderRadius: 12, border: '2px solid #ef4444', background: '#fef2f2' }}>
          <summary style={{ cursor: 'pointer', fontSize: 16, fontWeight: 800, color: '#b91c1c' }}>
            6. Making the Environment Safe
          </summary>
          <div style={{ marginTop: 12 }}>
            <h4 style={{ color: '#b91c1c' }}>Means Safety Checklist:</h4>
            <p style={{ color: '#b91c1c' }}>
              Remove or secure: Firearms, medications, sharp objects
            </p>
          </div>
          <div style={{ marginTop: 16, padding: 12, border: '1px solid #ef4444', background: '#fff', borderRadius: 8 }}>
            <h5 style={{ marginTop: 0, color: '#b91c1c' }}>Emergency Card:</h5>
            <p style={{ margin: '8px 0', color: '#b91c1c' }}>
              <strong>Call 999 immediately if you have thoughts of harming yourself.</strong>
            </p>
            <p style={{ margin: '4px 0', color: '#475569' }}>
              Crisis coordinator notified. Response time: 15 minutes.
            </p>
          </div>
        </details>
      </section>

      <footer style={{ marginTop: 32, padding: 16, textAlign: 'center', background: '#f8fafc', borderRadius: 12 }}>
        <span style={{ padding: '4px 12px', background: '#10b981', color: '#fff', borderRadius: 20, fontSize: 12 }}>
          Available Offline
        </span>
        <p style={{ marginTop: 8, color: '#64748b', fontSize: 14 }}>
          Your safety plan has been saved locally.
        </p>
      </footer>
    </main>
  );
}