import { useState } from 'react'
import challenges from '../data/challenges.json'

export default function Page(){
  const [selected, setSelected] = useState(null)
  const [done, setDone] = useState(false)
  const [score, setScore] = useState(null)

  function submitMock(){
    const s = 60 + Math.floor(Math.random()*35)
    setScore(s)
    setDone(true)
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto card">
        <h1 className="text-3xl font-bold mb-3">Micro-Challenges (Mock)</h1>
        <p className="text-slate-300 mb-4">Complete quick tasks to earn evidence for your Skill Genome.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {challenges.map(c=>(
            <div key={c.id} className="p-4 bg-slate-800 rounded-lg">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm text-slate-300">{c.summary}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>setSelected(c)} className="btn bg-indigo-500">Open</button>
                <button onClick={submitMock} className="btn bg-emerald-500">Submit Mock</button>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="mt-6 p-4 bg-slate-700 rounded-lg">
            <h3 className="font-bold">{selected.title}</h3>
            <p className="text-slate-300">{selected.description}</p>
            <div className="mt-3">
              <label className="text-sm text-slate-300">Short answer (mock)</label>
              <input className="w-full p-2 mt-1 rounded bg-slate-800" placeholder="Paste repo link or short notes" />
              <div className="mt-3 flex gap-2">
                <button onClick={()=>{ setSelected(null); setDone(false); setScore(null) }} className="btn bg-gray-500">Close</button>
                <button onClick={submitMock} className="btn bg-emerald-500">Submit Mock</button>
              </div>
            </div>
          </div>
        )}

        {done && (
          <div className="mt-6 p-4 bg-gradient-to-r from-emerald-600 to-sky-500 rounded-lg text-black">
            <h3 className="font-bold">Result: {score}%</h3>
            <p className="text-sm">Mock scoring gives quick feedback. In the real app this would run tests and update your Skill Genome.</p>
          </div>
        )}
      </div>
    </main>
  )
}
