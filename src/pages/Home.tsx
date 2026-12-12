import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import { SQUADS } from '../game/squads'
import { FORMATIONS } from '../game/formations'

const stats = [
  { label: 'Iconic squads', value: `${SQUADS.length}` },
  { label: 'Legends', value: `${SQUADS.reduce((n, s) => n + s.players.length, 0)}+` },
  { label: 'Formations', value: `${FORMATIONS.length}` },
  { label: 'Years spanned', value: '1966–2022' },
]

const steps = [
  {
    n: '01',
    title: 'Roll the draw',
    body: 'Each turn spins up a random historic national team — Brazil ’70, Argentina ’86, whoever the dice give you.',
  },
  {
    n: '02',
    title: 'Pick one legend',
    body: 'Choose a single player from that squad to fill an open slot in your formation. Choose wisely — you only get one.',
  },
  {
    n: '03',
    title: 'Simulate glory',
    body: 'Complete your XI and send them to a full World Cup campaign. Group stage to the final — can you lift the trophy?',
  },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* hero */}
      <section className="relative flex flex-col items-center pb-16 pt-14 text-center sm:pt-24">
        <span className="chip mb-6 animate-fade-up">⚽ The football drafting game</span>
        <div className="mb-6 animate-fade-up" style={{ animationDelay: '60ms' }}>
          <LogoMark size={72} />
        </div>
        <h1
          className="max-w-3xl animate-fade-up font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
          style={{ animationDelay: '120ms' }}
        >
          Draft the greatest
          <span className="block text-lime">starting XI ever.</span>
        </h1>
        <p
          className="mt-5 max-w-xl animate-fade-up text-base text-ash sm:text-lg"
          style={{ animationDelay: '180ms' }}
        >
          One draw. One squad. One pick. Assemble eleven legends from football history,
          then live or die by your choices in a simulated World Cup.
        </p>
        <div
          className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: '240ms' }}
        >
          <Link to="/play" className="btn-primary text-base">
            🎲 Play now
          </Link>
          <Link to="/leaderboard" className="btn-ghost text-base">
            View leaderboard
          </Link>
        </div>

        {/* stats */}
        <div
          className="mt-14 grid w-full max-w-3xl animate-fade-up grid-cols-2 gap-3 sm:grid-cols-4"
          style={{ animationDelay: '300ms' }}
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-4 py-5">
              <div className="font-display text-2xl font-bold text-lime sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-ash">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* how it works */}
      <section className="py-12">
        <p className="section-title text-center">How it works</p>
        <h2 className="mt-3 text-center font-display text-2xl font-bold sm:text-3xl">
          Three moves to a dream team
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="glass rounded-3xl p-6">
              <div className="font-display text-4xl font-bold text-lime/30">{s.n}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ash">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* squad showcase */}
      <section className="py-12">
        <p className="section-title text-center">The archive</p>
        <h2 className="mt-3 text-center font-display text-2xl font-bold sm:text-3xl">
          Legendary squads in the pool
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {SQUADS.map((s) => (
            <span
              key={s.id}
              className="chip border-white/10 bg-white/5 px-3.5 py-2 text-sm text-chalk"
            >
              <span className="text-base">{s.flag}</span> {s.nation}{' '}
              <span className="text-ash">{s.year}</span>
            </span>
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="mb-20 mt-8">
        <div className="glass relative overflow-hidden rounded-3xl px-6 py-14 text-center">
          <div className="pointer-events-none absolute inset-0 bg-pitch-radial opacity-60" />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold sm:text-4xl">
              Your legacy is one roll away.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-ash">
              No sign-up needed to play. Build your XI and climb the leaderboard.
            </p>
            <Link to="/play" className="btn-primary mt-7 text-base">
              🎲 Start drafting
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
