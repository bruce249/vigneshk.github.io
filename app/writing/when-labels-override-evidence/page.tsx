import PaperShell from '@/components/paper/PaperShell'
import WhenLabelsOverrideEvidence from '@/components/paper/WhenLabelsOverrideEvidence'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'When Labels Override Evidence · Vignesh Kanike',
  description:
    'A label shortcut in Laya, an encoder decision model: its circuit, its training origin, and how to remove it.',
  authors: [{ name: 'Vignesh Kanike' }],
}

export default function WhenLabelsOverrideEvidencePage() {
  return (
    <PaperShell>
      <main id="main">
        <WhenLabelsOverrideEvidence />
      </main>
    </PaperShell>
  )
}
