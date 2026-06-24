import React from 'react'
import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'

export default function ReStore() {
  return (
    <div>
      <PageHero eyebrow="The Store" title="ReStore"
        subtitle="Recycled-material products for individuals and a dedicated catalog for partner institutions." />
      <section className="container-page pb-24 grid sm:grid-cols-2 gap-6">
        <Link to="/restore/public"
          className="group rounded-[2rem] bg-ink text-paper p-10 flex flex-col justify-between min-h-[280px] transition-transform hover:-translate-y-1">
          <div>
            <span className="text-4xl" aria-hidden>👤</span>
            <h2 className="mt-6 text-2xl font-display font-bold">ReStore Public</h2>
            <p className="mt-3 text-paper/60 leading-relaxed">Hoodies, tees, totes, and footwear made from recycled material.</p>
          </div>
          <span className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-worth">
            Browse Products →
          </span>
        </Link>
        <Link to="/restore/login"
          className="group rounded-[2rem] bg-worth/15 border border-worth/30 p-10 flex flex-col justify-between min-h-[280px] transition-transform hover:-translate-y-1">
          <div>
            <span className="text-4xl" aria-hidden>🏢</span>
            <h2 className="mt-6 text-2xl font-display font-bold text-ink">ReStore Institutions</h2>
            <p className="mt-3 text-ink/60 leading-relaxed">Uniforms, kits, and branded merchandise for partner schools and companies.</p>
          </div>
          <span className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-worth-dark">
            Institution Login →
          </span>
        </Link>
      </section>
    </div>
  )
}
