import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import PageHero from './PageHero.jsx'

function genRef() { return `RL-${Math.random().toString(36).slice(2,7).toUpperCase()}` }

export default function Consultation() {
  const location = useLocation()
  const navigate = useNavigate()
  const pre = location.state || {}
  const [form, setForm] = useState({
    consultationType: 'Online Meeting',
    institutionName: pre.institutionName || '',
    contactPerson: '', phone: '', email: '',
    people: '', product: pre.productName || '',
    date: '', time: '',
  })

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/consultation/success', { state: { ...form, referenceId: genRef() } })
  }

  return (
    <div>
      <PageHero eyebrow="Let's Talk" title="Book A Consultation"
        subtitle="For schools, colleges, and corporates exploring a ReLoop partnership or bulk order." />
      <section className="container-page pb-24">
        <form onSubmit={handleSubmit} className="card max-w-xl mx-auto">
          <fieldset>
            <legend className="text-sm font-medium text-ink/70 mb-2">Consultation Type</legend>
            <div className="flex gap-3">
              {['Online Meeting','Offline Visit'].map(opt => (
                <button type="button" key={opt} onClick={() => upd('consultationType', opt)}
                  className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${form.consultationType===opt ? 'border-loop bg-loop/10 text-loop-dark' : 'border-ink/15 text-ink/60 hover:border-ink/30'}`}>
                  {opt}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid sm:grid-cols-2 gap-5 mt-6">
            {[
              ['Institution Name','text','institutionName',true,null],
              ['Contact Person','text','contactPerson',true,null],
              ['Phone Number','tel','phone',true,null],
              ['Email','email','email',true,null],
              ['Number Of People','number','people',true,'1'],
              ['Product Interested In','text','product',false,null],
              ['Preferred Date','date','date',true,null],
              ['Preferred Time','time','time',true,null],
            ].map(([label,type,key,req,min]) => (
              <label key={key} className="block">
                <span className="text-sm font-medium text-ink/70">{label}</span>
                <input type={type} value={form[key]} required={req} min={min}
                  onChange={e => upd(key, e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/15 px-4 py-3 bg-white focus:border-loop outline-none" />
              </label>
            ))}
          </div>
          <button type="submit" className="btn-primary mt-8 w-full">Submit</button>
        </form>
      </section>
    </div>
  )
}
