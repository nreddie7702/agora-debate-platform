'use client';
import { useEffect, useRef, useState, useMemo } from 'react';
import { useApp, getVotePct, fmt, fmtTime } from '@/context/AppContext';
import { Argument, ArgSide, FEED_NAMES, FEED_ACTIONS } from '@/lib/data';
import { Avatar, Tag, VoteBar, StrengthDots, EmptyState } from '@/components/ui';
import { showToast } from '@/components/ui';

interface DebatePageProps {
  debateId: string;
  onNavigate: (page: string) => void;
}

interface FeedEvent { name: string; action: string; icon: string; color: string; time: string; }

function randomFeedEvent(): FeedEvent {
  const name = FEED_NAMES[Math.floor(Math.random() * FEED_NAMES.length)];
  const [action, icon, color] = FEED_ACTIONS[Math.floor(Math.random() * FEED_ACTIONS.length)];
  return { name, action, icon, color, time: 'just now' };
}

export function DebatePage({ debateId, onNavigate }: DebatePageProps) {
  const { state, dispatch, getArgs, castVote, submitArg } = useApp();
  const debate = state.debates.find(d => d.id === debateId);
  const args = getArgs(debateId);
  const myVote = state.currentUser.votedDebates[debateId] as ArgSide | undefined;

  const [argFilter, setArgFilter] = useState<'all' | 'for' | 'against'>('all');
  const [argSort, setArgSort] = useState<'newest' | 'popular' | 'strongest'>('newest');
  const [selectedSide, setSelectedSide] = useState<ArgSide>('for');
  const [argText, setArgText] = useState('');
  const [aiSummary, setAiSummary] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [feedEvents, setFeedEvents] = useState<FeedEvent[]>([]);
  const [timerSecs, setTimerSecs] = useState(0);
  const [viewerCount, setViewerCount] = useState(0);

  useEffect(() => {
    setViewerCount(debate?.viewers ?? 0);
    setTimerSecs(debate?.secsRemaining ?? 0);
    setFeedEvents(
      FEED_NAMES.slice(0, 6).map(name => {
        const [action, icon, color] = FEED_ACTIONS[Math.floor(Math.random() * FEED_ACTIONS.length)];
        return { name, action, icon, color, time: Math.floor(Math.random() * 60) + 's ago' };
      })
    );
  }, [debateId]);

  useEffect(() => {
    if (!debate || debate.secsRemaining <= 0) return;
    const iv = setInterval(() => setTimerSecs(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(iv);
  }, [debateId]);

  useEffect(() => {
    const iv = setInterval(() => {
      setFeedEvents(prev => {
        const ev = randomFeedEvent();
        return [ev, ...prev.slice(0, 9)];
      });
      if (debate?.status === 'live') {
        const forD = Math.random() > 0.45 ? Math.floor(Math.random() * 4) + 1 : 0;
        const agD  = forD === 0 ? Math.floor(Math.random() * 3) + 1 : 0;
        dispatch({ type: 'TICK_VOTES', debateId, forDelta: forD, againstDelta: agD });
        setViewerCount(v => Math.max(0, v + Math.floor(Math.random() * 7) - 3));
      }
    }, 3500);
    return () => clearInterval(iv);
  }, [debateId, debate?.status]);

  const displayedArgs = useMemo(() => {
    let list = argFilter === 'all' ? args : args.filter(a => a.side === argFilter);
    if (argSort === 'popular')  list = [...list].sort((a, b) => b.likes - a.likes);
    if (argSort === 'strongest') list = [...list].sort((a, b) => b.strength - a.strength);
    return list;
  }, [args, argFilter, argSort]);

  if (!debate) {
    return <EmptyState icon="🔍" title="Debate not found" description="This debate may have been removed." />;
  }

  const pct = getVotePct(debate);
  const forArgs = args.filter(a => a.side === 'for');
  const againstArgs = args.filter(a => a.side === 'against');

  async function handleCastVote(side: ArgSide) {
    if (state.currentUser.votedDebates[debateId] === side) {
      showToast('Already voted this way!'); return;
    }
    await castVote(debateId, side);
    showToast(side === 'for' ? '✓ Voted FOR — +10 points!' : '✓ Voted AGAINST — +10 points!');
  }

  function likeArg(argId: string) {
    if (state.currentUser.likedArgs.has(argId)) { showToast('Already liked!'); return; }
    dispatch({ type: 'LIKE_ARG', argId, debateId });
    showToast('♥ Liked! +5 points');
  }

  async function handleSubmitArg() {
    if (argText.trim().length < 15) { showToast('Write a bit more (15+ characters)'); return; }
    await submitArg(debateId, selectedSide, argText.trim());
    setArgText('');
    showToast('✓ Argument posted! +25 points earned 🎉');
  }

  async function generateAiSummary() {
    if (!debate) return;
    if (args.length < 2) {
      showToast('Need at least 2 arguments to summarize!'); return;
    }
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: debate.title, arguments: args })
      });
      const data = await res.json();
      if (data.summary) {
        setAiSummary(data.summary);
      } else if (data.error) {
        showToast(data.error);
      }
    } catch (e) {
      showToast('AI Summary generation failed.');
    } finally {
      setIsAiLoading(false);
    }
  }

  const iconColorMap: Record<string, string> = { red: '#e63946', blue: '#1d4e89', green: '#2a9d8f', gold: '#f4a261' };

  return (
    <div className="animate-fadeIn">
      {/* DEBATE HEADER */}
      <div style={{
        background: 'var(--ink)', color: 'var(--paper)',
        padding: '2rem 1.5rem', position: 'relative', overflow: 'hidden',
        borderBottom: '2px solid rgba(244,162,97,0.3)'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 15% 60%,rgba(230,57,70,0.12) 0%,transparent 55%),radial-gradient(ellipse at 85% 40%,rgba(29,78,137,0.12) 0%,transparent 55%)',
          pointerEvents: 'none'
        }} />
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
          <button onClick={() => onNavigate('browse')} style={{
            background: 'none', border: 'none', color: 'rgba(245,240,232,0.4)',
            fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
            letterSpacing: '0.05em', padding: 0, marginBottom: '1rem', display: 'block'
          }}>← Back to Debates</button>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {debate.status === 'live' ? <span className="tag tag-live">● LIVE</span>
              : debate.status === 'upcoming' ? <span className="tag tag-green">UPCOMING</span>
              : <span className="tag" style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(245,240,232,0.4)' }}>ENDED</span>}
            <span className="tag tag-gold">{debate.category}</span>
            {debate.featured && <span className="tag tag-red">★ FEATURED</span>}
            {debate.secsRemaining > 0 && (
              <span style={{
                fontFamily: "'DM Mono',monospace", fontSize: '0.72rem', color: 'var(--gold)',
                background: 'rgba(244,162,97,0.1)', padding: '0.2rem 0.6rem',
                borderRadius: 4, border: '1px solid rgba(244,162,97,0.2)'
              }}>{fmtTime(timerSecs)} remaining</span>
            )}
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: 'rgba(245,240,232,0.4)' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
              {fmt(viewerCount)} watching
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Bebas Neue',sans-serif",
            fontSize: 'clamp(1.6rem,4vw,2.8rem)',
            letterSpacing: '0.04em', lineHeight: 1.05, marginBottom: '0.75rem'
          }}>{debate.title}</h1>
          <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: '1.5rem', maxWidth: 760 }}>
            {debate.summary}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.25)', borderRadius: 8, padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '0.3rem' }}>FOR</div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{debate.forLabel}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.4)', marginTop: '0.25rem' }}>{forArgs.length} arguments</div>
            </div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.4rem', color: 'rgba(245,240,232,0.25)', letterSpacing: '0.1em', textAlign: 'center' }}>VS</div>
            <div style={{ background: 'rgba(29,78,137,0.12)', border: '1px solid rgba(29,78,137,0.25)', borderRadius: 8, padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5b9bd5', marginBottom: '0.3rem' }}>AGAINST</div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{debate.againstLabel}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.4)', marginTop: '0.25rem' }}>{againstArgs.length} arguments</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <Avatar initials={debate.host.initials} color={debate.host.color} size="sm" />
            <span style={{ fontSize: '0.75rem', color: 'rgba(245,240,232,0.45)' }}>
              Hosted by <strong style={{ color: 'rgba(245,240,232,0.75)' }}>{debate.host.name}</strong>
            </span>
            <span style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.3)', marginLeft: 'auto', fontFamily: "'DM Mono',monospace" }}>{debate.createdAt}</span>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{
        maxWidth: 1100, margin: '0 auto', padding: '1.5rem',
        display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start'
      }}>
        {/* LEFT */}
        <div>
          {/* VOTE */}
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>Live Vote Tally</div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.75rem', color: 'var(--muted)' }}>{fmt(pct.total)} votes cast</div>
            </div>
            <VoteBar pctFor={pct.for} height={12} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, marginTop: '0.65rem', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--red)' }}>{pct.for}% FOR</span>
              <span style={{ color: 'var(--blue)' }}>{pct.against}% AGAINST</span>
            </div>
            {debate.status !== 'ended' ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button
                  className={`btn ${myVote === 'for' ? 'btn-red' : 'btn-outline-red'}`}
                  onClick={() => handleCastVote('for')}
                >↑ {myVote === 'for' ? 'Voted FOR' : 'Vote FOR'}</button>
                <button
                  className={`btn ${myVote === 'against' ? 'btn-blue' : 'btn-outline-blue'}`}
                  onClick={() => handleCastVote('against')}
                >↓ {myVote === 'against' ? 'Voted AGAINST' : 'Vote AGAINST'}</button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '0.5rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
                This debate has ended. Final results above.
              </div>
            )}
          </div>

          {/* ARG TABS */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(['all', 'for', 'against'] as const).map(f => (
              <button key={f} onClick={() => setArgFilter(f)} style={{
                background: argFilter === f ? (f === 'all' ? 'var(--ink)' : f === 'for' ? 'var(--red)' : 'var(--blue)') : 'transparent',
                color: argFilter === f ? 'white' : f === 'for' ? 'var(--red)' : f === 'against' ? 'var(--blue)' : 'var(--muted)',
                border: `1.5px solid ${f === 'for' ? 'var(--red)' : f === 'against' ? 'var(--blue)' : argFilter === 'all' ? 'var(--ink)' : 'var(--border)'}`,
                borderRadius: 6, padding: '0.45rem 1rem',
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', cursor: 'pointer', transition: 'all 0.15s'
              }}>
                {f === 'all' ? `All (${args.length})` : f === 'for' ? `FOR (${forArgs.length})` : `AGAINST (${againstArgs.length})`}
              </button>
            ))}
            <div style={{ marginLeft: 'auto' }}>
              <select
                className="form-input"
                style={{ border: '1.5px solid var(--border)', padding: '0.4rem 0.7rem', fontSize: '0.75rem', fontWeight: 600, width: 'auto' }}
                value={argSort}
                onChange={e => setArgSort(e.target.value as typeof argSort)}
              >
                <option value="newest">Newest First</option>
                <option value="popular">Most Liked</option>
                <option value="strongest">Strongest</option>
              </select>
            </div>
          </div>

          {/* ARGS LIST */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
            {displayedArgs.length === 0
              ? <EmptyState icon="💬" title="No arguments here yet" description="Be the first to make your case!" />
              : displayedArgs.map((arg, i) => (
                <ArgCard
                  key={arg.id}
                  arg={arg}
                  delay={i * 0.05}
                  isMe={arg.userId === state.currentUser.id}
                  liked={state.currentUser.likedArgs.has(arg.id)}
                  onLike={() => likeArg(arg.id)}
                  onRebut={() => {
                    setSelectedSide(arg.side === 'for' ? 'against' : 'for');
                    showToast(`Rebutting ${arg.userName} — write your argument below`);
                  }}
                />
              ))
            }
          </div>

          {/* POST ARG */}
          {debate.status !== 'ended' && (
            <div className="card">
              <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
                Post Your Argument
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '0.85rem' }}>
                <button
                  className={`btn btn-sm ${selectedSide === 'for' ? 'btn-red' : 'btn-outline-red'}`}
                  onClick={() => setSelectedSide('for')}
                >↑ Arguing FOR</button>
                <button
                  className={`btn btn-sm ${selectedSide === 'against' ? 'btn-blue' : 'btn-outline-blue'}`}
                  onClick={() => setSelectedSide('against')}
                >↓ Arguing AGAINST</button>
              </div>
              <textarea
                className="form-input"
                rows={4}
                placeholder={selectedSide === 'for' ? 'Make your case FOR the motion…' : 'Make your case AGAINST the motion…'}
                maxLength={500}
                value={argText}
                onChange={e => setArgText(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.65rem' }}>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.72rem', color: argText.length > 450 ? 'var(--red)' : 'var(--muted)' }}>
                  {argText.length}/500
                </span>
                <button className="btn btn-primary" onClick={handleSubmitArg}>Post Argument →</button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* AI Summary */}
          <div className="card" style={{ border: '1.5px solid var(--gold)', background: 'rgba(244,162,97,0.03)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.05rem', letterSpacing: '0.1em', color: 'var(--gold)' }}>✨ Gemini Analyst</div>
              <button
                className="btn btn-sm btn-outline-gold"
                onClick={generateAiSummary}
                disabled={isAiLoading}
                style={{ fontSize: '0.65rem', padding: '0.2rem 0.6rem' }}
              >
                {isAiLoading ? 'Analyzing...' : 'Summarize'}
              </button>
            </div>
            {aiSummary ? (
              <p style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--muted)', fontStyle: 'italic' }}>
                {aiSummary}
              </p>
            ) : (
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', padding: '0.5rem' }}>
                Click to generate an AI breakdown of the current arguments.
              </div>
            )}
          </div>

          {/* Live feed */}
          <div style={{ background: 'var(--ink)', borderRadius: 'var(--radius-md)', padding: '1.25rem', color: 'var(--paper)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.05rem', letterSpacing: '0.1em', color: 'var(--gold)' }}>⚡ Live Activity</div>
              <span className="tag tag-live" style={{ fontSize: '0.58rem' }}>LIVE</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {feedEvents.map((ev, i) => (
                <div key={i} className="animate-fadeIn" style={{
                  display: 'flex', gap: '0.65rem', padding: '0.55rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.05)'
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: (iconColorMap[ev.color] || '#888') + '22',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.65rem', flexShrink: 0, marginTop: 2
                  }}>{ev.icon}</div>
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'rgba(245,240,232,0.65)', lineHeight: 1.4 }}>
                      <strong style={{ color: 'var(--paper)' }}>{ev.name}</strong> {ev.action}
                    </div>
                    <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.28)', fontFamily: "'DM Mono',monospace", marginTop: 1 }}>{ev.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="card">
            <div className="section-label" style={{ marginBottom: '0.85rem' }}>Stats</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              {[
                [fmt(pct.total), 'Total Votes', 'var(--ink)'],
                [fmt(viewerCount), 'Watching', 'var(--green)'],
                [String(args.length), 'Arguments', 'var(--blue)'],
                [pct.for + '%', 'Leading Side', 'var(--red)'],
              ].map(([v, l, c]) => (
                <div key={l} style={{ textAlign: 'center', padding: '0.85rem', background: 'var(--cream)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.7rem', letterSpacing: '0.04em', color: c as string, lineHeight: 1 }}>{v}</div>
                  <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '0.25rem' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top args */}
          <div className="card">
            <div className="section-label" style={{ marginBottom: '0.85rem' }}>Top Arguments</div>
            {[...args].sort((a, b) => b.likes - a.likes).slice(0, 3).map(a => (
              <div key={a.id} style={{
                padding: '0.6rem 0', borderBottom: '1px solid var(--border)',
                display: 'flex', gap: '0.6rem', alignItems: 'flex-start', cursor: 'pointer'
              }}>
                <Avatar initials={a.userInitials} color={a.userColor} size="sm" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {a.text.slice(0, 60)}…
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <span style={{ fontSize: '0.65rem', color: a.side === 'for' ? 'var(--red)' : 'var(--blue)', fontWeight: 700 }}>{a.side.toUpperCase()}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>♥ {a.likes}</span>
                  </div>
                </div>
              </div>
            ))}
            {args.length === 0 && <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>No arguments yet</div>}
          </div>

          {/* Share */}
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.75rem' }}>Share This Debate</div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => { navigator.clipboard.writeText(window.location.href); showToast('🔗 Copied to Clipboard!'); }}>🔗 Copy Link</button>
              <button className="btn btn-ghost btn-sm" onClick={() => window.open(`https://twitter.com/intent/tweet?text=Check out this debate: ${encodeURIComponent(debate.title)}&url=${encodeURIComponent(window.location.href)}`, '_blank')}>🐦 Twitter</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- ARG CARD ---- */
function ArgCard({ arg, delay, isMe, liked, onLike, onRebut }: {
  arg: Argument; delay: number; isMe: boolean; liked: boolean;
  onLike: () => void; onRebut: () => void;
}) {
  return (
    <div className="card animate-fadeUp" style={{
      borderLeft: `4px solid ${arg.side === 'for' ? 'var(--red)' : 'var(--blue)'}`,
      animationDelay: `${delay}s`
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Avatar initials={arg.userInitials} color={arg.userColor} size="sm" />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>
              {arg.userName}
              {isMe && <span className="tag tag-gold" style={{ fontSize: '0.55rem', marginLeft: '0.4rem' }}>YOU</span>}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--muted)', fontFamily: "'DM Mono',monospace" }}>{arg.time}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className={`tag ${arg.side === 'for' ? 'tag-red' : 'tag-blue'}`}>
            {arg.side === 'for' ? '↑ FOR' : '↓ AGAINST'}
          </span>
          <StrengthDots strength={arg.strength} />
        </div>
      </div>

      <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: '#222', marginBottom: '1rem' }}>{arg.text}</p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={onLike}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
            background: liked ? '#fff0f0' : 'transparent',
            border: `1px solid ${liked ? 'rgba(230,57,70,0.3)' : 'var(--border)'}`,
            color: liked ? 'var(--red)' : 'var(--muted)',
            borderRadius: 6, padding: '0.3rem 0.65rem',
            fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s'
          }}
        >
          ♥ {arg.likes}
        </button>
        <button onClick={onRebut} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
          background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)',
          borderRadius: 6, padding: '0.3rem 0.65rem', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s'
        }}>↩ Rebut</button>
        <button onClick={() => { navigator.clipboard.writeText(window.location.href); showToast('🔗 Link copied!'); }} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
          background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)',
          borderRadius: 6, padding: '0.3rem 0.65rem', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s'
        }}>↗ Share</button>
        {arg.replies > 0 && (
          <button onClick={() => showToast(`💬 ${arg.replies} replies`)} style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
            background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)',
            borderRadius: 6, padding: '0.3rem 0.65rem', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer'
          }}>💬 {arg.replies}</button>
        )}
      </div>
    </div>
  );
}
