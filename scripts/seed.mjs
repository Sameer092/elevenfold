// Seed the optional Supabase content catalog from the bundled dataset.
//
// Usage:
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run seed
//
// The service-role key bypasses RLS and must NEVER be shipped to the client.
// Get it from Supabase → Project Settings → API → service_role (secret).

import { createClient } from '@supabase/supabase-js'
import { SQUADS } from '../src/game/squads.ts'

const url = process.env.SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !key) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars.')
  process.exit(1)
}

const supabase = createClient(url, key, { auth: { persistSession: false } })

const squads = SQUADS.map(({ id, nation, year, flag, accent }) => ({
  id,
  nation,
  year,
  flag,
  accent,
}))

const players = SQUADS.flatMap((s) =>
  s.players.map((p) => ({
    id: p.id,
    squad_id: s.id,
    name: p.name,
    pos: p.pos,
    role: p.role,
    rating: p.rating,
  })),
)

const { error: sErr } = await supabase.from('squads').upsert(squads)
if (sErr) throw sErr
console.log(`✓ upserted ${squads.length} squads`)

const { error: pErr } = await supabase.from('players').upsert(players)
if (pErr) throw pErr
console.log(`✓ upserted ${players.length} players`)

console.log('Seed complete.')
