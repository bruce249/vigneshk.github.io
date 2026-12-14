import LanguageAsAnOversightSurface from '@/components/paper/LanguageAsAnOversightSurface'
import PaperShell from '@/components/paper/PaperShell'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Language as an Oversight Surface in Agent-to-Agent Systems · Vignesh Kanike',
  description:
    'A benchmark of routing, collaboration, monitorability and language selection under evasion pressure.',
  authors: [{ name: 'Vignesh Kanike' }],
}

export default function LanguageAsAnOversightSurfacePage() {
  return (
    <PaperShell>
      <main id="main">
        <LanguageAsAnOversightSurface />
      </main>
    </PaperShell>
  )
}
