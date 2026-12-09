import React from 'react';
import { motion } from 'framer-motion';
import { Avatar, PersonId } from './avatars';

/*
 * Slide 2 tells the story in 4 build steps:
 *  0 — what the parents have (HMO add-on + private policy + both work plans)
 *  1 — what the kids have (all 4 extra plans!)
 *  2 — Uri (5) needs a ₪1,800 private specialist
 *  3 — four plans might pay: who do we submit to, in what order?
 * Coverage split matches real Israeli dual-income families & our prototype insurers:
 * Maccabi Sheli, Harel, Migdal, Menora (Amit's work), Phoenix (Noa's work).
 */

const COLS = ['HMO add-on', 'Private', 'Work (Amit)', 'Work (Noa)'];

const ROWS: { who: PersonId; name: string; sub: string; plans: string[]; step: number; kids?: boolean }[] = [
  { who: 'amit', name: 'Amit', sub: 'Dad', plans: ['Maccabi Sheli', 'Harel', 'Menora', 'Phoenix'], step: 0 },
  { who: 'noa', name: 'Noa', sub: 'Mom', plans: ['Maccabi Sheli', 'Migdal', 'Menora', 'Phoenix'], step: 0 },
  { who: 'uri', name: 'Kids', sub: 'ages 2, 5, 8', plans: ['Maccabi Sheli', 'Migdal', 'Menora', 'Phoenix'], step: 1, kids: true },
];

const DOT: Record<string, string> = {
  'Maccabi Sheli': '#0EA5E9',
  Harel: '#DC2626',
  Migdal: '#4F46E5',
  Menora: '#0D9488',
  Phoenix: '#EA580C',
};

const QUESTIONS = ['Does basic Maccabi cover it?', 'Who do we send it to first?', 'Which forms does each one want?', 'Can we claim from more than one?'];

const TABLE_COLS = '1.08fr 1.12fr 0.84fr 0.92fr 0.96fr';

const CoverageTable: React.FC<{ step: number }> = ({ step }) => {
  const highlightKids = step >= 2;
  return (
    <div className="glass-card" style={{ padding: '14px 16px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: TABLE_COLS,
          gap: 6,
          padding: '0 8px 10px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <span />
        {COLS.map((c) => (
          <span key={c} className="mono" style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>
            {c}
          </span>
        ))}
      </div>

      {ROWS.map((r) => {
        const shown = step >= r.step;
        const hot = r.kids && highlightKids;
        return (
          <motion.div
            key={r.name}
            initial={false}
            animate={{ opacity: shown ? 1 : 0.15 }}
            transition={{ duration: 0.45 }}
            style={{
              display: 'grid',
              gridTemplateColumns: TABLE_COLS,
              gap: 6,
              alignItems: 'center',
              padding: '11px 8px',
              marginTop: 6,
              borderRadius: 12,
              background: hot ? '#FFFBEB' : 'transparent',
              border: hot ? '1px solid #FDE68A' : '1px solid transparent',
              transition: 'background 0.4s ease, border-color 0.4s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
              <Avatar who={r.who} mood="neutral" size={38} shadow={false} ring="#FFFFFF" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.1 }}>{r.name}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>{r.sub}</div>
              </div>
            </div>
            {r.plans.map((p) => (
              <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.8, fontWeight: 700, color: 'var(--ink)', whiteSpace: 'nowrap' }}>
                <span style={{ width: 7.5, height: 7.5, borderRadius: 99, background: DOT[p], flexShrink: 0 }} />
                {p}
                {hot && <span style={{ color: '#D97706', fontWeight: 800 }}>?</span>}
              </div>
            ))}
          </motion.div>
        );
      })}

      <div
        style={{
          marginTop: 8,
          padding: '8px 10px',
          borderRadius: 10,
          background: '#F1F5F9',
          fontSize: 13.5,
          fontWeight: 600,
          color: 'var(--ink-muted)',
        }}
      >
        Everyone also has basic Maccabi, paid through health tax
      </div>

      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-secondary)' }}>Extra plans · 5 companies</span>
        <span style={{ whiteSpace: 'nowrap' }}>
          <span className="static-num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>₪1,200</span>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-muted)' }}> / month</span>
        </span>
      </div>
    </div>
  );
};

const EventCard: React.FC<{ step: number }> = ({ step }) => {
  const showEvent = step >= 2;
  const showQuestion = step >= 3;
  return (
    <motion.div
      className="glass-card"
      initial={false}
      animate={{ opacity: showEvent ? 1 : 0.15 }}
      transition={{ duration: 0.45 }}
      style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Avatar who="uri" mood="worried" size={64} ring="#FDE68A" shadow={false} />
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.25 }}>Uri (5) needs a private specialist</div>
          <div style={{ marginTop: 4, whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-muted)' }}>The bill: </span>
            <span className="static-num" style={{ fontSize: 24, fontWeight: 800, color: 'var(--ink)' }}>₪1,800</span>
          </div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: showQuestion ? 1 : 0 }}
        transition={{ duration: 0.45 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}
      >
        <div style={{ fontSize: 15, fontWeight: 700, color: '#92400E' }}>Four plans might pay. Noa asks:</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {QUESTIONS.map((q) => (
            <div key={q} style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-secondary)' }}>
              {q}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 15, fontWeight: 800, color: '#C2410C', lineHeight: 1.35 }}>
          It’s too complicated. The receipt goes in the drawer.
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Slide1Hook: React.FC<{ step?: number; onStep?: (s: number) => void }> = ({ step = 99, onStep }) => (
  <div onClick={() => step < 3 && onStep?.(step + 1)} style={{ cursor: step < 3 ? 'pointer' : 'default' }}>
    <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
      <span className="pulse-dot" />
      02 · The Problem
    </motion.div>
    <motion.h1
      className="slide-h1"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05 }}
      style={{ fontSize: 'clamp(32px, 3.6vw, 50px)', marginBottom: 10 }}
    >
      Meet Noa &amp; Amit
    </motion.h1>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.15 }}
      style={{ fontSize: 18, fontWeight: 500, color: 'var(--ink-secondary)', marginBottom: 22 }}
    >
      On top of basic Maccabi, both parents have private plans — and each added the family to their work plan.
    </motion.div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.62fr 1fr', gap: 18, alignItems: 'stretch' }}>
      <CoverageTable step={step} />
      <EventCard step={step} />
    </div>
  </div>
);
