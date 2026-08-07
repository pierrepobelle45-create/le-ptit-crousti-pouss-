import { motion } from 'framer-motion'
import { business } from '../data/business'
import { eteNote, pizzasEte, saladesEte, type EteItem } from '../data/ete'
import { Section } from '../components/Section'
import { IngredientsLine } from '../components/Ingredients'

const reveal = {
  initial: { y: 26, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, margin: '-70px' },
} as const

export function Ete() {
  return (
    <Section id="ete" tone="paper" eyebrow="Carte d'été" index="02 — De saison">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SunStamp />
            <h2 className="mt-5 font-display text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.92] text-encre">
              La carte d'été —<br />
              <span className="font-serif italic font-normal text-basilic">
                burrata, truffe, basilic
              </span>
              .
            </h2>
          </div>
          <p className="max-w-[32ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-encre/60 md:text-right">
            {eteNote}
          </p>
        </div>

        {/* Pizzas d'été */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-encre/15 bg-encre/15 sm:grid-cols-2 lg:grid-cols-3">
          {pizzasEte.map((p, i) => (
            <PizzaEteCard key={p.name} item={p} delay={i * 0.06} />
          ))}
        </div>

        {/* Salades de l'été */}
        <motion.div
          {...reveal}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 overflow-hidden rounded-sm bg-basilic-deep text-farine"
        >
          <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-farine/15 px-6 py-6 md:px-8">
            <h3 className="font-display text-3xl text-farine md:text-4xl">
              Nos salades de l'été
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-farine/55">
              servies bien fraîches
            </span>
          </header>
          <div className="grid grid-cols-1 gap-px bg-farine/15 sm:grid-cols-2">
            {saladesEte.map((s) => (
              <div key={s.name} className="bg-basilic-deep p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-serif text-xl leading-tight text-farine md:text-2xl">
                    {s.name}
                  </h4>
                  <span className="shrink-0 font-mono text-base text-croute-soft md:text-lg">
                    {price(s.price)}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-farine/70">
                  <IngredientsLine text={s.ingredients} highlight={s.highlight} tone="croute" />
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pied de section */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-encre/20 pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-encre/60">
            ✦ Carte d'été · sur place ou à emporter
          </p>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-full bg-encre px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-farine transition-colors hover:bg-tomate"
          >
            Commander
            <span className="font-display tracking-normal text-[12px]">{business.phone}</span>
          </a>
        </div>
      </div>
    </Section>
  )
}

function PizzaEteCard({ item, delay }: { item: EteItem; delay: number }) {
  return (
    <motion.article
      {...reveal}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={`group relative p-6 md:p-7 ${
        item.featured ? 'bg-tomate/[0.07] ring-1 ring-inset ring-tomate/30' : 'bg-farine'
      }`}
    >
      <div className="mb-4 h-5">
        {item.terroir && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-basilic px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.25em] text-farine">
            ✦ Haut-Doubs
          </span>
        )}
      </div>

      <header className="flex items-baseline justify-between gap-4 border-b border-encre/15 pb-4">
        <h3 className="max-w-[16ch] font-display text-2xl leading-[0.95] text-encre sm:min-h-[3.3rem] md:text-[1.7rem]">
          {item.name}
        </h3>
        <span className="shrink-0 font-mono text-base text-tomate md:text-lg">
          {price(item.price)}
        </span>
      </header>

      <p className="mt-4 text-sm leading-relaxed text-encre/75">
        <IngredientsLine text={item.ingredients} highlight={item.highlight} tone="basilic" />
      </p>

      <footer className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-encre/45">
        <span>
          base · <span className="text-tomate">tomate</span>
        </span>
        <span className="opacity-60 transition-opacity group-hover:opacity-100">appeler ↗</span>
      </footer>
    </motion.article>
  )
}

function SunStamp() {
  return (
    <svg viewBox="0 0 128 56" className="h-9 w-auto text-croute" fill="none" aria-hidden>
      <path d="M40 48a24 24 0 0 1 48 0Z" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
        <path d="M64 18V8" />
        <path d="m44 30-8-8" />
        <path d="m84 30 8-8" />
        <path d="M34 48H22" />
        <path d="M94 48h12" />
      </g>
    </svg>
  )
}

const price = (v: number) => `${v.toFixed(2).replace('.', ',')} €`
