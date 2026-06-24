import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { verifyLogin } from './data.js'
import { useApp } from './AppContext.jsx'

export default function InstitutionLogin() {
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { loginInstitution } = useApp()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const match = verifyLogin(id.trim(), password.trim())
    if (!match) { setError('ID or password incorrect. Try a demo account below.'); return }
    setError('')
    loginInstitution(match)
    navigate(match.type === 'school' ? '/restore/school' : '/restore/corporate')
  }

  function fillDemo(demoId, demoPass) { setId(demoId); setPassword(demoPass); setError('') }

  return (
    <div>
      <PageHero eyebrow="ReStore · Institutions" title="Institution Login" subtitle="Sign in to your school or corporate dashboard." />
      <section className="container-page pb-24 grid lg:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="card max-w-md">
          <label className="block text-sm font-medium text-ink/70">Institution ID</label>
          <input value={id} onChange={e => setId(e.target.value)} placeholder="e.g. VME2026" required
            className="mt-1.5 w-full rounded-xl border border-ink/15 px-4 py-3 bg-white focus:border-loop outline-none" />
          <label className="block text-sm font-medium text-ink/70 mt-5">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required
            className="mt-1.5 w-full rounded-xl border border-ink/15 px-4 py-3 bg-white focus:border-loop outline-none" />
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn-primary mt-6 w-full">Log In</button>
          <p className="mt-5 text-xs text-ink/40">
            Don't have access? <Link to="/repartners" className="text-loop-dark hover:underline">Become a RePartner</Link>.
          </p>
        </form>
        <div className="space-y-4">
          <p className="eyebrow">Demo Accounts</p>
          {[['Demo School Login','Vidya Mandir Estancia','VME2026','demo123'],['Demo Corporate Login','TEA TIDES','TT2026','demo456']].map(([label,name,did,pass]) => (
            <div key={did} className="rounded-2xl border border-ink/10 bg-white/60 p-5">
              <p className="eyebrow">{label}</p>
              <p className="mt-2 font-display font-semibold">{name}</p>
              <div className="mt-3 flex gap-4 font-mono text-sm text-ink/60">
                <span>ID: <span className="text-ink">{did}</span></span>
                <span>Pass: <span className="text-ink">{pass}</span></span>
              </div>
              <button onClick={() => fillDemo(did, pass)} className="mt-4 text-sm font-medium text-loop-dark hover:underline">
                Use this account →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
