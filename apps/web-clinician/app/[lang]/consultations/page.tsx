'use client';

export default function Consultations() {
  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: 24 }}>
      <h1>Clinical Workstation / محطة العمل السريرية</h1>
      <p style={{ color: '#64748b' }}>SOAP charting and patient assessment</p>

      {/* Patient Header */}
      <div style={{ padding: 20, borderRadius: 12, border: '1px solid #e2e8f0', marginTop: 24 }}>
        <h2 style={{ margin: '0 0 16px 0' }}>Patient Intake / المقابلة الأولية</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#64748b' }}>Emirates ID / الهوية</label>
            <input type="text" placeholder="784-****-*******-1" style={{ width: '100%', padding: 8, border: '1px solid #e2e8f0', borderRadius: 4, marginTop: 4 }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#64748b' }}>Name / الاسم</label>
            <input type="text" placeholder="Patient Name" style={{ width: '100%', padding: 8, border: '1px solid #e2e8f0', borderRadius: 4, marginTop: 4 }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#64748b' }}>Age / العمر</label>
            <input type="number" placeholder="34" style={{ width: '100%', padding: 8, border: '1px solid #e2e8f0', borderRadius: 4, marginTop: 4 }} />
          </div>
        </div>
      </div>

      {/* SOAP Editor */}
      <div style={{ marginTop: 24 }}>
        <h2 style={{ color: '#1e3a8a' }}>SOAP Note / ملاحظة SOAP</h2>

        <div style={{ marginTop: 16 }}>
          <h3 style={{ color: '#1e3a8a' }}>S - Subjective / ذاتي</h3>
          <textarea placeholder="Patient-reported symptoms and concerns..." style={{ width: '100%', padding: 12, border: '1px solid #e2e8f0', borderRadius: 8, minHeight: 80 }}></textarea>
        </div>

        <div style={{ marginTop: 16 }}>
          <h3 style={{ color: '#1e3a8a' }}>O - Objective / موضوعي</h3>
          <textarea placeholder="Wearable metrics, vital signs, clinical observations..." style={{ width: '100%', padding: 12, border: '1px solid #e2e8f0', borderRadius: 8, minHeight: 80 }}></textarea>
        </div>

        <div style={{ marginTop: 16 }}>
          <h3 style={{ color: '#1e3a8a' }}>A - Assessment / التقييم</h3>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <select style={{ flex: 1, padding: 8, border: '1px solid #e2e8f0', borderRadius: 4 }}>
              <option>F41.1 Generalized Anxiety Disorder</option>
              <option>F32.1 Major Depressive Disorder</option>
              <option>E11 Type 2 Diabetes</option>
            </select>
            <button style={{ padding: '8px 16px', border: '1px solid #2563eb', borderRadius: 4, background: '#2563eb', color: '#fff', cursor: 'pointer' }}>Add</button>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <h3 style={{ color: '#1e3a8a' }}>P - Plan / الخطة</h3>
          <textarea placeholder="Treatment plan, medications, follow-up..." style={{ width: '100%', padding: 12, border: '1px solid #e2e8f0', borderRadius: 8, minHeight: 80 }}></textarea>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button style={{ padding: '12px 24px', border: '1px solid #10b981', borderRadius: 8, background: '#10b981', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            Sign & Sync to Malaffi
          </button>
          <button style={{ padding: '12px 24px', border: '1px solid #64748b', borderRadius: 8, background: '#fff', color: '#64748b', fontWeight: 700, cursor: 'pointer' }}>
            Save Draft
          </button>
        </div>
      </div>
    </main>
  );
}