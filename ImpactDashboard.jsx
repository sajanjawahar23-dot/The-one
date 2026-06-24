import React from 'react'
import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import StatCounter from './StatCounter.jsx'
import LoopRing from './LoopRing.jsx'
import { GRAND_TOTAL_KG, TOTAL_BINS } from './data.js'

const CO2_SAVED = Math.round(GRAND_TOTAL_KG * 2.5)
const TIMELINE = [
  { month: 'April 2026', title: 'Pilot Launch', body: 'First 7 ReBins installed across Chennai campuses and IT parks.' },
  { month: 'May 2026', title: 'Bengaluru Expansion', body: 'Network grows to 2 cities as 3 more institutions come on board.' },
  { month: 'June 2026', title: '55kg Milestone', body: 'Collection crosses 55kg across 11 active ReBins and 11 partner institutions.' },
]

export default function ImpactDashboard() {
  return (
    <div>
      <PageHero eyebrow="The Numbers" title="Impact Dashboard"
        subtitle="Three months in, the loop is already measurable. Here's exactly what's been diverted." />
      <section className="container-page pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            [GRAND_TOTAL_KG,'kg','Plastic Collected'],
            [1100,'','Bottles Recycled'],
            [TOTAL_BINS,'','Active ReBins'],
            [2,'','Cities'],
            [3,'','Months'],
          ].map(([v,s,l]) => (
            <div key={l} className="rounded-2xl border border-ink/10 bg-white/60 p-5 text-center">
              <p className="font-mono text-2xl sm:text-3xl font-bold text-loop-dark">
                <StatCounter value={v} suffix={s} />
              </p>
              <p className="text-xs text-ink/50 mt-1 uppercase tracking-wide">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-page pb-16">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            [CO2_SAVED,200,'CO2 Saved','kg'],
            [11,11,'Institutions Engaged',''],
            [5200,6000,'Community Reached',''],
          ].map(([v,max,l,s]) => (
            <div key={l} className="rounded-3xl border border-ink/10 bg-white/60 p-8 flex flex-col items-center text-center">
              <LoopRing value={v} max={max} size={130} label={`${v.toLocaleString()}${s}`} colorClass="text-loop" />
              <p className="mt-4 text-sm text-ink/55 uppercase tracking-wide">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-ink text-paper">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow text-loop-light">The Journey So Far</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">Three Months, One Loop.</h2>
          <div className="mt-12 grid sm:grid-cols-3 gap-8">
            {TIMELINE.map(t => (
              <div key={t.month}>
                <span className="font-mono text-sm text-worth">{t.month}</span>
                <div className="h-px w-full bg-paper/15 my-3" />
                <h3 className="font-display font-semibold text-lg">{t.title}</h3>
                <p className="mt-2 text-sm text-paper/60 leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page py-20 text-center">
        <Link to="/restore" className="btn-primary"><span aria-hidden>🛍</span> Explore ReStore</Link>
      </section>
    </div>
  )
}
