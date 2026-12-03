import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/primitives';
import { BuyerWorkflowTabs } from '@/components/modules/BuyerWorkflowTabs';

export const metadata: Metadata = { title: 'Solutions by Buyer' };

export default function SolutionsPage() {
  return <div className="space-y-12 py-14 md:py-16"><section className="mx-auto max-w-7xl space-y-8 px-4 md:px-page-margin"><SectionHeading title="Tailored Clinical Workflows for Every Buyer." description="Choose your organization type to explore how TherapySculpt routes patient signals into stepped-care triage, comorbidity briefs, and portable FHIR R4 records." /><BuyerWorkflowTabs /></section></div>;
}