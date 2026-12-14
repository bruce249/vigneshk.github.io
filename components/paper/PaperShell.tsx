'use client'

import Link from 'next/link'
import { useLayoutEffect, useState, type ReactNode } from 'react'

type TocItem = {
  id: string
  text: string
}

function slug(text: string) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64)
  return base || 'section'
}

export default function PaperShell({ children }: { children: ReactNode }) {
  const [toc, setToc] = useState<TocItem[]>([])
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    document.body.classList.add('reading-paper')

    const root = document.querySelector('.arxiv-html .paper')
    const items: TocItem[] = []
    if (root) {
      root.querySelectorAll('h2').forEach((node) => {
        const heading = node as HTMLElement
        const section = heading.closest('section')
        let id = heading.id
        if (!id && section?.id && section.querySelector('h2') === heading) {
          id = section.id
        }
        if (!id) {
          const base = slug(heading.textContent || 'section')
          id = base
          let n = 2
          while (document.getElementById(id)) id = `${base}-${n++}`
          heading.id = id
        }
        const text = (heading.textContent || '').replace(/\s+/g, ' ').trim()
        if (text) items.push({ id, text })
      })
    }
    setToc(items)

    return () => {
      document.body.classList.remove('reading-paper')
    }
  }, [])

  return (
    <div className="arxiv-html">
      <script
        dangerouslySetInnerHTML={{
          __html: `document.body.classList.add('reading-paper')`,
        }}
      />
      <div className="arxiv-bar">
        <Link href="/writing">Writing</Link>
        <button
          type="button"
          className="arxiv-toc-toggle"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Contents
        </button>
      </div>
      <div className="arxiv-layout">
        <nav className={`arxiv-toc${open ? ' is-open' : ''}`} aria-label="Contents">
          <ol>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="arxiv-main">{children}</div>
      </div>
    </div>
  )
}
