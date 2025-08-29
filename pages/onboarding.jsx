import { useState } from 'react'
import dynamic from 'next/dynamic'
const Radar = dynamic(()=>import('../components/RadarChart'), { ssr:false })

export default function Onboarding(){
  const defaultSkills = { JavaScript:3, React:3, 'Data Analysis':2, 'Communication':2, 'System Design':1 }
  const [skills, setSkills] = useState(defaultSkills)

  function setSkill(k, v){
    setSkills(prev=>({...prev, [k]: Number(v)}))
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-2xl font-bold mb-3">Skill Genome — Rate Yourself</h2>
          <p className="text-slate-300 mb-4">Slide 0 (novice) to 5 (expert). Your radar updates live.</p>
          {Object.keys(skills).map(k=>(
            <div key={k} className="flex items-center gap-3 mb-3">
              <div className="w-36">{k}</div>
              <input type="range" min="0" max="5" value={skills[k]} onChange={e=>setSkill(k, e.target.value)} />
              <div className="w-8 text-right">{skills[k]}</div>
            </div>
          ))}
        </div>
        <div className="card flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-3">Skill Radar</h2>
          <Radar skills={skills} />
          <p className="mt-3 text-slate-300 text-sm">This visualization represents your Skill Genome.</p>
        </div>
      </div>
    </main>
  )
}
