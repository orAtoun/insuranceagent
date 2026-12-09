import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

/*
 * Two separate problems, each with its own sourced numbers:
 *  1. Paying twice — duplicate coverage (Ministries of Finance & Health; Competition Authority interim report, July 2021, p.19: ~34% held excess cover)
 *  2. Leaving money & care behind — Competition Authority interim report, July 2021, p.20: 70% of claimants with critical-illness compensation policies at
 *     several companies claimed from only one (even when legally entitled to collect from all);
 *     Midgam / ynet / Phoenix survey: 52% of Israelis barely know or don't know their medical rights (only 6% know them well) and 27% delayed/gave up on seeing a specialist due to bureaucracy.
 * Each maps to the CoverOS tools on Slide 5 (Next: Track & audit / Now: Ask + Claim).
 */
const PROBLEMS = [
  {
    n: 1,
    title: 'Paying twice',
    lead: 'Families pay for two plans that cover the same thing.',
    stats: [
      { value: '₪1.5B', label: 'wasted every year on duplicate coverage', source: '₪1,300–₪2,000 per family · Ministries of Finance & Health' },
      { value: '34%', label: 'of insured people held duplicate coverage', source: 'Competition Authority, 2021 (data 2012–2018)' },
    ],
    fix: 'CoverOS next: Track & audit',
  },
  {
    n: 2,
    title: 'Leaving money & care behind',
    lead: 'Families don’t know their rights — or give up on bureaucracy.',
    stats: [
      { value: '70%', label: 'with cover at several insurers claimed from just one', source: 'Critical-illness claims (legally owed from all) · Competition Authority, 2021' },
      { value: '27%', label: 'gave up on seeing a specialist because of the bureaucracy', source: '52% barely know their medical rights · Midgam / ynet survey' },
    ],
    fix: 'CoverOS now: Ask before you pay · Claim in a minute',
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
      Israelis spend <strong style={{ color: '#38BDF8' }}>₪17.9B a year</strong> on private health insurance{' '}
      <span className="mono" style={{ fontSize: 12, color: '#94A3B8' }}>(CMA, 2024)</span> — and lose money in two ways:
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
            <div style={{ fontSize: 15, fontWeight: 500, color: '#CBD5E1', marginTop: 4, lineHeight: 1.4 }}>{p.lead}</div>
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
        Start with families with 2+ kids
        <span style={{ fontWeight: 500, color: '#CBD5E1' }}> — many plans, from several companies</span>
      </div>
    </motion.div>
  </div>
);
