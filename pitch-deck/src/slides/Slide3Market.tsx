import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const PROBLEMS = [
  {
    n: 1,
    title: 'Paying for overlapping coverage',
    stats: [
      { value: '40%', label: 'pay for two health plans: private insurance and their HMO’s extra plan.', source: 'Israelis aged 20+ · CBS Social Survey, 2023' },
      { value: '34%', label: 'had two or more policies covering the same thing.', source: 'Policyholders studied · Competition Authority · 2012–2018' },
    ],
    fix: 'Spot overlapping coverage',
  },
  {
    n: 2,
    title: 'People struggle to use their coverage',
    stats: [
      { value: '70%', label: 'claimed from just one insurer.', source: 'Critical illness claimants with multiple insurers · Competition Authority' },
      { value: '27%', label: 'put off or skipped seeing a specialist because the process was too complicated.', source: 'Midgam / ynet / Phoenix survey' },
    ],
    fix: 'Find the right plan and prepare a claim',
  },
];

export const Slide3Market: React.FC = () => (
  <div>
    <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
      <TrendingUp size={14} />
      03 · The Market
    </motion.div>
    <motion.h1
      className="slide-h1"
      style={{ marginBottom: 10, fontSize: 'clamp(34px, 3.9vw, 54px)' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
    >
      Noa &amp; Amit are not alone
    </motion.h1>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      style={{ fontSize: 18, fontWeight: 500, color: '#CBD5E1', marginBottom: 22 }}
    >
      <strong style={{ color: '#38BDF8' }}>₪17.9B</strong> in Israeli health insurance premiums in 2024{' '}
      <span className="mono" style={{ fontSize: 12, color: '#94A3B8' }}>(CMA)</span>
    </motion.div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
      {PROBLEMS.map((p, i) => (
        <motion.div
          key={p.title}
          className="dark-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.12 }}
          style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.07em', color: '#FBBF24', textTransform: 'uppercase' }}>
              Problem {p.n}
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#F8FAFC', marginTop: 2 }}>{p.title}</div>
          </div>

          {p.stats.map((st) => (
            <div key={st.label} style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 12, borderTop: '1px solid rgba(148,163,184,0.16)' }}>
              {st.value && (
                <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.03em', color: '#FBBF24', lineHeight: 1, minWidth: 112, whiteSpace: 'nowrap' }}>
                  {st.value}
                </div>
              )}
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: '#F1F5F9', lineHeight: 1.3 }}>{st.label}</div>
                <div className="mono" style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 3 }}>{st.source}</div>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 'auto', fontSize: 13.5, fontWeight: 700, color: '#7DD3FC' }}>→ {p.fix}</div>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      style={{
        marginTop: 18,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '14px 22px',
        borderRadius: 16,
        background: 'rgba(56,189,248,0.12)',
        border: '1.5px solid rgba(56,189,248,0.35)',
      }}
    >
      <div className="mono" style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', color: '#38BDF8', whiteSpace: 'nowrap' }}>
        GO-TO-MARKET
      </div>
      <div style={{ fontSize: 19, fontWeight: 800, color: '#F8FAFC' }}>
        Families with 2+ kids
        <span style={{ fontWeight: 500, color: '#CBD5E1' }}> and multiple plans</span>
      </div>
    </motion.div>
  </div>
);
