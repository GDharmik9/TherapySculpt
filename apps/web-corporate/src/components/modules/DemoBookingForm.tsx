'use client';

import { z } from 'zod';
import { useState, type FormEvent } from 'react';

const bookingSchema = z.object({
  organization: z.string().min(1, 'Select an organization type.'),
  volume: z.string().min(1, 'Select a monthly patient volume.'),
  integration: z.string().min(1, 'Select an integration preference.'),
  email: z.string().trim().email('Enter a valid work email address.'),
});

type BookingField = keyof z.infer<typeof bookingSchema>;
type BookingErrors = Partial<Record<BookingField, string>>;

const selectClass = 'w-full rounded border border-outline bg-white px-4 py-3 text-body-md text-on-surface';

export function DemoBookingForm() {
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = bookingSchema.safeParse({
      organization: formData.get('organization'), volume: formData.get('volume'),
      integration: formData.get('integration'), email: formData.get('email'),
    });
    if (!parsed.success) {
      const nextErrors: BookingErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === 'string' && key in bookingSchema.shape) nextErrors[key as BookingField] = issue.message;
      }
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <label className="block space-y-1.5"><span className="text-label-lg">Organization Type</span><select className={selectClass} name="organization" defaultValue="Hospital Chain"><option>Hospital Chain</option><option>Outpatient Clinic</option><option>Solo Psychologist / Doctor</option><option>Health System</option></select>{errors.organization && <span className="text-label-sm text-on-accent-amber">{errors.organization}</span>}</label>
      <label className="block space-y-1.5"><span className="text-label-lg">Monthly Patient Volume</span><select className={selectClass} name="volume" defaultValue="Under 1,000 patients / month"><option>Under 1,000 patients / month</option><option>1,000–5,000 patients / month</option><option>5,000–25,000 patients / month</option><option>25,000+ patients / month</option></select>{errors.volume && <span className="text-label-sm text-on-accent-amber">{errors.volume}</span>}</label>
      <label className="block space-y-1.5"><span className="text-label-lg">Integration Needs</span><select className={selectClass} name="integration" defaultValue="ABDM / FHIR R4"><option>ABDM / FHIR R4</option><option>Standalone Portal</option><option>Custom integration discovery</option></select>{errors.integration && <span className="text-label-sm text-on-accent-amber">{errors.integration}</span>}</label>
      <label className="block space-y-1.5"><span className="text-label-lg">Work Email</span><input autoComplete="email" className={selectClass} name="email" placeholder="you@organization.org" type="email" />{errors.email && <span className="text-label-sm text-on-accent-amber">{errors.email}</span>}</label>
      <button className="w-full rounded bg-primary px-5 py-3 text-label-lg text-white transition-colors duration-state-change hover:bg-primary-hover" type="submit">Request Live Architecture Demo</button>
      {submitted && <p aria-live="polite" className="rounded bg-emerald-soft px-4 py-3 text-label-lg text-on-emerald-soft">Request validated. This demo form is not connected to a booking service; please contact the TherapySculpt team to schedule.</p>}
    </form>
  );
}