import dynamic from 'next/dynamic'
const Constellation = dynamic(()=>import('../components/Constellation'), { ssr:false })

export default function Page(){
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto card">
        <h1 className="text-3xl font-bold mb-4">Skill Constellations</h1>
        <p className="text-slate-300 mb-4">Explore career nodes and how skills connect them. Click a node to view details.</p>
        <Constellation />
      </div>
    </main>
  )
}
