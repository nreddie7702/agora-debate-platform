'use client';
import { useApp } from '@/context/AppContext';
import { Avatar } from '@/components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function LeaderboardPage() {
  const { state } = useApp();
  const rankColors = ['#f4a261', '#aaa', '#cd7f32'];
  const podium = [
    state.leaderboard[1] || null, 
    state.leaderboard[0] || null, 
    state.leaderboard[2] || null
  ];
  const podiumRanks = [2, 1, 3];

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.8rem', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>🏆 Leaderboard</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Ranked by total points earned through debating, voting, and engaging</p>
      </div>

      {/* Analytics Chart */}
      <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--ink)' }}>
          Top Debaters Distribution
        </div>
        <div style={{ height: 260, width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={state.leaderboard.slice(0, 10)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: 'rgba(0,0,0,0.05)' }} 
                contentStyle={{ background: 'var(--ink)', border: 'none', borderRadius: 8, color: 'var(--paper)', fontSize: '0.85rem', fontWeight: 600 }} 
                itemStyle={{ color: 'var(--gold)' }}
              />
              <Bar dataKey="points" radius={[4, 4, 0, 0]}>
                {state.leaderboard.slice(0, 10).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr 1fr', gap: '1rem', marginBottom: '2rem', alignItems: 'end' }}>
        {podium.map((u, i) => u ? (
          <div key={u.id || i} className="card animate-fadeUp" style={{
            textAlign: 'center', padding: '1.5rem 1rem',
            borderTop: `4px solid ${rankColors[podiumRanks[i] - 1]}`,
            animationDelay: `${i * 0.1}s`
          }}>
            <div style={{
              fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.5rem',
              color: rankColors[podiumRanks[i] - 1], lineHeight: 1, marginBottom: '0.5rem'
            }}>
              {podiumRanks[i] === 1 ? '🥇 1ST' : podiumRanks[i] === 2 ? '🥈 2ND' : '🥉 3RD'}
            </div>
            <Avatar initials={u.initials} color={u.color} size="lg" />
            <div style={{ fontWeight: 800, fontSize: '0.95rem', marginTop: '0.75rem', marginBottom: '0.25rem' }}>{u.name}</div>
            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.8rem', color: 'var(--muted)' }}>{(u.points || 0).toLocaleString()} pts</div>
            <div style={{ fontSize: '0.8rem', marginTop: '0.4rem' }}>{u.badge || 'Newcomer'}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.3rem' }}>{u.debates || 0} debates</div>
          </div>
        ) : (
          <div key={`empty-${i}`} style={{ opacity: 0.3 }} className="card">
             <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: '0.8rem' }}>
               Empty
             </div>
          </div>
        ))}
      </div>

      {/* Full table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)' }}>
              {['Rank', 'Debater', 'Points', 'Debates', 'Badge'].map(h => (
                <th key={h} style={{
                  padding: '0.75rem 1rem', textAlign: 'left',
                  fontSize: '0.68rem', fontWeight: 800,
                  letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)'
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.leaderboard.map((u, i) => (
              <tr key={u.id || u.name} style={{
                borderBottom: '1px solid var(--border)',
                transition: 'background 0.15s',
                cursor: 'pointer'
              }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--cream)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ padding: '0.85rem 1rem' }}>
                  <span style={{
                    fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.4rem',
                    letterSpacing: '0.04em', color: i < 3 ? rankColors[i] : 'var(--muted)'
                  }}>#{u.rank}</span>
                </td>
                <td style={{ padding: '0.85rem 1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Avatar initials={u.initials} color={u.color} size="sm" />
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{u.name}</div>
                  </div>
                </td>
                <td style={{ padding: '0.85rem 1rem', fontFamily: "'DM Mono',monospace", fontWeight: 600 }}>{(u.points || 0).toLocaleString()}</td>
                <td style={{ padding: '0.85rem 1rem', fontFamily: "'DM Mono',monospace", color: 'var(--muted)' }}>{u.debates || 0}</td>
                <td style={{ padding: '0.85rem 1rem', fontSize: '0.82rem' }}>{u.badge || 'Member'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Your stats */}
      <div className="card" style={{ marginTop: '1.5rem', background: 'var(--ink)', color: 'var(--paper)', border: 'none' }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.2rem', letterSpacing: '0.08em', color: 'var(--gold)', marginBottom: '1rem' }}>Your Stats</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }}>
          {[
            [state.currentUser.points, 'Points Earned', 'var(--gold)'],
            [Object.keys(state.currentUser.votedDebates).length, 'Debates Voted', 'var(--blue)'],
            [state.currentUser.postedArgs.length, 'Arguments Posted', 'var(--red)'],
            [state.currentUser.likedArgs.size, 'Likes Given', 'var(--green)'],
          ].map(([v, l, c]) => (
            <div key={l as string} style={{ textAlign: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '1rem' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2rem', color: c as string, lineHeight: 1, marginBottom: '0.25rem' }}>{v as number}</div>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.45)' }}>{l as string}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
