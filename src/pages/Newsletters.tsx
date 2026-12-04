import { ArrowRight, Mail } from 'lucide-react'

import { Reveal } from '../components/Reveal'
import { Button, Container, PageHeader } from '../components/ui'
import { NEWSLETTERS } from '../data'
import { useMeta } from '../lib/meta'
import { useUi } from '../lib/ui'

export function Newsletters() {
  const { openNewsletter } = useUi()
  useMeta({ title: 'Newsletters', description: 'Four free newsletters, each with one job.' })
  return (
    <Container className="pt-10 sm:pt-14">
      <PageHeader title="Newsletters" intro="Four free newsletters, each with one job. Pick the ones that fit your week; unsubscribe from any of them in one click." />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {NEWSLETTERS.map((n, i) => (
          <Reveal key={n.id} delay={(i % 2) * 0.06}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-media bg-elevated p-7 ring-1 ring-line transition-[box-shadow,transform] duration-300 ring-inset hover:-translate-y-0.5 hover:shadow-card sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-[0.18] transition-transform duration-500 ease-out-soft group-hover:scale-x-100" style={{ background: n.tone }} />
              <div className="flex items-center gap-3.5">
                <span className="grid size-12 place-items-center rounded-card text-white" style={{ background: n.tone }}>
                  <Mail className="size-5.5" />
                </span>
                <div>
                  <h2 className="text-[22px] leading-tight font-bold tracking-[-0.015em]">{n.name}</h2>
                  <p className="text-[14px] text-muted">{n.cadence}</p>
                </div>
              </div>
              <p className="mt-5 flex-1 text-[16px] leading-relaxed text-ink-2">{n.description}</p>
              <div className="mt-7 flex items-center justify-between">
                <span className="text-[14px] font-medium text-muted">{n.readers}</span>
                <Button variant="secondary" size="sm" onClick={() => openNewsletter(n.id)} className="group/btn h-10">
                  Subscribe <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}
