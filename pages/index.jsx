import Link from 'next/link'
export default function Home(){
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="card max-w-3xl w-full text-center">
        <h1 className="text-4xl font-extrabold mb-2">KaleidoPath — Visual Prototype</h1>
        <p className="mb-6 text-slate-300">Mock data, vivid visuals: Skill Genome, Constellations & Challenges — deployable to Vercel right away.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/onboarding"><a className="btn bg-emerald-500 text-black">Start Onboarding</a></Link>
          <Link href="/constellations"><a className="btn bg-violet-500">Explore Constellations</a></Link>
          <Link href="/challenges"><a className="btn bg-sky-500">Micro Challenges</a></Link>
        </div>
      </div>
      <footer className="mt-8 text-sm text-slate-400">No Supabase — everything runs locally with mock JSON.</footer>
    </main>
  )
}
