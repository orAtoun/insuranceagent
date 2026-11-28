import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, HelpCircle, Layers, Shield, Briefcase } from 'lucide-react';

const FAMILY = [
  { name: 'Noa (Mom)', note: 'Own HMO + Private', active: false, parentLink: true },
  { name: 'Amit (Dad)', note: 'Work Group · Covers Kids!', active: false, parentLink: true },
  { name: 'Kid 1 (8)', note: 'Needs ₪1,800 MRI', active: true, parentLink: false },
  { name: 'Kid 2 (5)', note: 'Own HMO + Private', active: false, parentLink: false },
  { name: 'Kid 3 (2)', note: 'Own HMO + Private', active: false, parentLink: false },
];

const LAYERS = [
  { num: 'L1', name: 'National Health Basket', sub: 'Public baseline', color: '#64748B', bg: '#F8FAFC' },
  { num: 'L2', name: 'Maccabi Gold', sub: 'HMO supplemental · Per person', color: '#0EA5E9', bg: '#F0F9FF' },
  { num: 'L3', name: 'Personal Private Plan', sub: 'Individual policy + Exclusions', color: '#2563EB', bg: '#EFF6FF' },
  { num: 'L4', name: 'Dad’s Workplace Group', sub: 'Covers spouse & kids too', color: '#4F46E5', bg: '#EEF2FF' },
];

export const Slide2Tangle: React.FC = () => {
  return (
    <div>
      {/* Header Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, marginBottom: 24 }}>
        <div>
          <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
            <Layers size={14} />
            03 · The Real Problem
          </motion.div>
          <motion.h1 className="slide-h1" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            4 layers. 5 people. <span className="serif-accent">1 urgent MRI.</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
            padding: '10px 18px',
            borderRadius: 99,
            background: '#FFF7ED',
            border: '2px solid rgba(234,88,12,0.34)',
            color: '#C2410C',
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          <AlertTriangle size={17} />
          Case: 8-year-old needs Private MRI (₪1,800)
        </motion.div>
      </div>

      {/* Main Single-Case Animated Flow Stage */}
      <div
        className="glass-card"
        style={{
          padding: '28px 32px',
          display: 'grid',
          gridTemplateColumns: '0.92fr 105px 1.2fr 95px 1fr',
          alignItems: 'center',
        }}
      >
        {/* Col 1: 5 Family Members (highlighting Kid 1 + Dad's Policy Covering Kids) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {FAMILY.map((m, idx) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + idx * 0.06 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '10px 14px',
                borderRadius: 14,
                background: m.active ? '#FFF7ED' : idx === 1 ? '#EEF2FF' : '#FFFFFF',
                border: m.active
                  ? '2px solid #EA580C'
                  : idx === 1
                    ? '2px solid #6366F1'
                    : '1.5px solid #E2E8F0',
                boxShadow: m.active ? '0 8px 22px rgba(234,88,12,0.14)' : 'none',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 15.5,
                    fontWeight: 800,
                    color: m.active ? '#C2410C' : idx === 1 ? '#4338CA' : 'var(--ink)',
                  }}
                >
                  {m.name}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: idx === 1 ? '#4F46E5' : 'var(--ink-muted)' }}>
                  {m.note}
                </div>
              </div>
              {idx === 1 && <Briefcase size={17} color="#4F46E5" />}
              {m.active && <span className="pulse-dot" style={{ background: '#EA580C' }} />}
            </motion.div>
          ))}
        </div>

        {/* Smooth Glowing Pulse Paths Left (Showing Kid's own policies + Dad's work policy crossing over!) */}
        <svg viewBox="0 0 105 330" style={{ width: '100%', height: 330, overflow: 'visible' }}>
          {[
            { d: 'M 0 165 C 50 165, 50 42, 105 42', color: '#94A3B8', dur: 2.4 },
            { d: 'M 0 165 C 50 165, 50 124, 105 124', color: '#0EA5E9', dur: 1.9 },
            { d: 'M 0 165 C 50 165, 50 206, 105 206', color: '#2563EB', dur: 2.1 },
            { d: 'M 0 98 C 56 98, 48 288, 105 288', color: '#4F46E5', dur: 1.7 },
            { d: 'M 0 165 C 52 195, 55 288, 105 288', color: '#EA580C', dur: 1.6 },
          ].map((p, i) => (
            <g key={i}>
              <path d={p.d} fill="none" stroke={p.color} strokeWidth={2.2} opacity={0.28} />
              <motion.path
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="18 90"
                animate={{ strokeDashoffset: [108, 0] }}
                transition={{ repeat: Infinity, duration: p.dur, ease: 'linear' }}
              />
            </g>
          ))}
        </svg>

        {/* Col 2: 4 Overlapping Policy Layers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {LAYERS.map((l, idx) => (
            <motion.div
              key={l.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 + idx * 0.08 }}
              style={{
                padding: '13px 18px',
                borderRadius: 15,
                background: l.bg,
                border: `2px solid ${l.color}36`,
                borderLeft: `6px solid ${l.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Shield size={21} color={l.color} style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--ink)' }}>{l.name}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)' }}>{l.sub}</div>
                </div>
              </div>
              <span className="mono" style={{ fontSize: 12.5, fontWeight: 800, color: l.color }}>
                {l.num}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Glowing Converging Signals Right */}
        <svg viewBox="0 0 95 330" style={{ width: '100%', height: 330, overflow: 'visible' }}>
          {[
            'M 0 42 C 48 42, 48 165, 95 165',
            'M 0 124 C 48 124, 48 165, 95 165',
            'M 0 206 C 48 206, 48 165, 95 165',
            'M 0 288 C 48 288, 48 165, 95 165',
          ].map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="#EA580C" strokeWidth={2.2} opacity={0.25} />
              <motion.path
                d={d}
                fill="none"
                stroke="#EA580C"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="16 84"
                animate={{ strokeDashoffset: [100, 0] }}
                transition={{ repeat: Infinity, duration: 1.45 + i * 0.14, ease: 'linear' }}
              />
            </g>
          ))}
        </svg>

        {/* Col 3: One Sharp Confusion Point */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
          style={{
            padding: '26px 22px',
            borderRadius: 20,
            background: 'linear-gradient(160deg, #FFF7ED 0%, #FFFFFF 100%)',
            border: '2px solid rgba(234, 88, 12, 0.38)',
            boxShadow: '0 16px 38px rgba(234, 88, 12, 0.12)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 27, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.15, marginBottom: 18 }}>
            Who pays first?
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              'Maccabi Gold first?',
              'Covered by Dad’s Work?',
              'Excluded on Personal?',
            ].map((q) => (
              <div
                key={q}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: '#FFFFFF',
                  border: '1.5px solid rgba(234, 88, 12, 0.24)',
                  fontSize: 15,
                  fontWeight: 700,
                  color: 'var(--ink)',
                }}
              >
                <HelpCircle size={17} color="#EA580C" style={{ flexShrink: 0 }} />
                {q}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
