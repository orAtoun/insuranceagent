import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Users, Plane, Home, Car, Sparkles, ArrowUpRight, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    phase: 'P0 · NOW',
    title: 'Private Health',
    color: '#2563EB',
    bg: '#EFF6FF',
    heightOffset: 56,
    chips: ['Cited Q&A', 'Claim Packets', 'HMO + Private'],
  },
  {
    phase: 'P1 · NEXT',
    title: 'Household Health',
    color: '#0EA5E9',
    bg: '#F0F9FF',
    heightOffset: 28,
    chips: ['Claims History', 'Double-Spend Audit', 'Event Calendar'],
  },
  {
    phase: 'P2 · VISION',
    title: 'All Family Insurance',
    color: '#4F46E5',
    bg: '#EEF2FF',
    heightOffset: 0,
    chips: ['Travel', 'Home', 'Auto'],
  },
];

export const Slide7Vision: React.FC = () => {
  return (
    <div>
      <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
        <Sparkles size={14} />
        08 · Vision &amp; Expansion
      </motion.div>

      <motion.h1
        className="slide-h1"
        style={{ marginBottom: 28 }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Start with health.{' '}
        <span className="serif-accent">Own the household.</span>
      </motion.h1>

      {/* Ascending 3-Step Visual Staircase */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, alignItems: 'end', marginBottom: 26 }}>
        {STEPS.map((s, idx) => (
          <motion.div
            key={s.phase}
            className="glass-card"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 + idx * 0.14 }}
            style={{
              padding: '26px 26px 24px 26px',
              marginTop: s.heightOffset,
              borderTop: `6px solid ${s.color}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                className="mono"
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: s.color,
                  background: s.bg,
                  padding: '5px 12px',
                  borderRadius: 99,
                }}
              >
                {s.phase}
              </span>

              <div style={{ display: 'flex', gap: 8, color: s.color }}>
                {idx === 0 && <HeartPulse size={28} />}
                {idx === 1 && <Users size={28} />}
                {idx === 2 && (
                  <>
                    <Plane size={24} />
                    <Home size={24} />
                    <Car size={24} />
                  </>
                )}
              </div>
            </div>

            <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              {s.title}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {s.chips.map((chip) => (
                <span
                  key={chip}
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--ink)',
                    background: s.bg,
                    border: `1.5px solid ${s.color}33`,
                    padding: '7px 13px',
                    borderRadius: 11,
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Closing Bar */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        style={{
          borderRadius: 20,
          padding: '20px 30px',
          background: 'linear-gradient(135deg, #091226 0%, #162E61 60%, #1D4ED8 100%)',
          color: '#FFFFFF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 20,
          boxShadow: '0 18px 44px rgba(29, 78, 216, 0.26)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              background: 'rgba(56, 189, 248, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#7DD3FC',
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={26} />
          </div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>
              Zero Commission Conflict
            </div>
            <div style={{ fontSize: 15, color: '#BAE6FD', marginTop: 2 }}>
              Subscription or Employer Benefit &middot; 100% on the family’s side
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 22, fontWeight: 800 }}>
            CoverOS
            <ArrowUpRight size={22} color="#7DD3FC" />
          </div>
          <div style={{ fontSize: 15, color: '#BAE6FD', marginTop: 2 }}>
            Sergey &middot; Yuval &middot; Or
          </div>
        </div>
      </motion.div>
    </div>
  );
};
