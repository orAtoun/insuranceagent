import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Receipt,
  ShieldAlert,
  Briefcase,
  HeartPulse,
  Stethoscope,
  CheckCircle2,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';

const CHAOS_CARDS = [
  { label: '84-Page Policy PDF', icon: FileText, rot: -5, xOff: -6, color: '#4F46E5' },
  { label: 'Personal Exclusion', icon: ShieldAlert, rot: 4, xOff: 8, color: '#EA580C' },
  { label: 'Dad’s Work Group', icon: Briefcase, rot: -3, xOff: -4, color: '#0EA5E9' },
  { label: 'Maccabi Gold Rules', icon: HeartPulse, rot: 5, xOff: 10, color: '#0284C7' },
  { label: 'MRI Bill · ₪1,800', icon: Receipt, rot: -4, xOff: -2, color: '#D97706' },
  { label: 'Doctor Referral Scan', icon: Stethoscope, rot: 3, xOff: 6, color: '#2563EB' },
];

const CLARITY_CARDS = [
  { title: 'Exact Page Citation', tag: 'Policy §4.2 · p.14' },
  { title: 'Exclusion Caught', tag: 'Before you pay' },
  { title: '1-Click Claim Packet', tag: 'Ready · You approve' },
];

/* 10 Luminous Flowing Silk Strands (ElevenLabs / Wonderful acoustic-ribbon aesthetic) */
const SILK_STRANDS = [
  { d1: 'M 0 36 C 110 36, 150 185, 220 185 S 330 68, 440 68', d2: 'M 0 36 C 130 65, 160 175, 220 185 S 310 55, 440 68', w: 2.6, grad: 'silkBlue', dur: 4.4 },
  { d1: 'M 0 100 C 100 100, 155 185, 220 185 S 325 68, 440 68', d2: 'M 0 100 C 120 130, 150 190, 220 185 S 315 80, 440 68', w: 2.0, grad: 'silkCyan', dur: 5.1 },
  { d1: 'M 0 162 C 115 162, 160 185, 220 185 S 330 185, 440 185', d2: 'M 0 162 C 125 140, 165 198, 220 185 S 320 170, 440 185', w: 3.0, grad: 'silkBlue', dur: 4.8 },
  { d1: 'M 0 226 C 115 226, 160 185, 220 185 S 330 185, 440 185', d2: 'M 0 226 C 125 250, 165 172, 220 185 S 320 202, 440 185', w: 2.4, grad: 'silkIndigo', dur: 5.4 },
  { d1: 'M 0 288 C 105 288, 155 185, 220 185 S 325 304, 440 304', d2: 'M 0 288 C 120 260, 150 178, 220 185 S 315 290, 440 304', w: 2.2, grad: 'silkCyan', dur: 4.6 },
  { d1: 'M 0 350 C 110 350, 150 185, 220 185 S 330 304, 440 304', d2: 'M 0 350 C 130 322, 160 194, 220 185 S 310 318, 440 304', w: 2.8, grad: 'silkGreen', dur: 5.0 },
  { d1: 'M 0 68 C 135 90, 150 185, 220 185 S 300 185, 440 185', d2: 'M 0 68 C 115 45, 165 195, 220 185 S 335 198, 440 185', w: 1.4, grad: 'silkCyan', dur: 6.2 },
  { d1: 'M 0 320 C 135 295, 150 185, 220 185 S 300 185, 440 185', d2: 'M 0 320 C 115 340, 165 175, 220 185 S 335 172, 440 185', w: 1.4, grad: 'silkIndigo', dur: 6.0 },
];

export const Slide5Solution: React.FC = () => {
  return (
    <div>
      <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
        <ShieldCheck size={14} />
        06 · Introducing CoverOS
      </motion.div>

      <motion.h1
        className="slide-h1"
        style={{ marginBottom: 24 }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Chaos in. <span className="serif-accent">Clarity out.</span>
      </motion.h1>

      {/* 6 Chaotic Cards → Luminous Flowing Silk Threads → 3 Calm Outputs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.88fr 1.45fr 0.92fr',
          alignItems: 'center',
        }}
      >
        {/* Left: 6 Scattered, Tilted Messy Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, zIndex: 4 }}>
          {CHAOS_CARDS.map((doc, idx) => {
            const Icon = doc.icon;
            return (
              <motion.div
                key={doc.label}
                initial={{ opacity: 0, x: -20, rotate: doc.rot }}
                animate={{ opacity: 1, x: doc.xOff, rotate: doc.rot }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                transition={{ delay: 0.08 + idx * 0.06 }}
                className="glass-card"
                style={{
                  padding: '11px 15px',
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  borderLeft: `5px solid ${doc.color}`,
                }}
              >
                <Icon size={19} color={doc.color} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 15.5, fontWeight: 800, color: 'var(--ink)' }}>{doc.label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Center: ElevenLabs / Wonderful Inspired Flowing Luminous Silk Strands */}
        <div style={{ position: 'relative', height: 390, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 440 390" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              <linearGradient id="silkBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="silkCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EA580C" stopOpacity="0.55" />
                <stop offset="48%" stopColor="#0EA5E9" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id="silkIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.6" />
                <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="silkGreen" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D97706" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.95" />
              </linearGradient>
              <radialGradient id="focalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                <stop offset="60%" stopColor="#2563EB" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Soft Ambient Focal Glow at the Convergence Knot */}
            <motion.circle
              cx="220"
              cy="185"
              r="92"
              fill="url(#focalGlow)"
              animate={{ r: [84, 102, 84], opacity: [0.75, 1, 0.75] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            />

            {/* Breathing Flowing Silk Strands */}
            {SILK_STRANDS.map((s, idx) => (
              <g key={idx}>
                <motion.path
                  d={s.d1}
                  fill="none"
                  stroke={`url(#${s.grad})`}
                  strokeWidth={s.w}
                  strokeLinecap="round"
                  opacity={0.72}
                  animate={{ d: [s.d1, s.d2, s.d1] }}
                  transition={{ repeat: Infinity, duration: s.dur, ease: 'easeInOut' }}
                />
                {/* Shimmering light pulse gliding along each strand */}
                <motion.path
                  d={s.d1}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={s.w + 0.8}
                  strokeLinecap="round"
                  strokeDasharray="24 460"
                  opacity={0.85}
                  animate={{ strokeDashoffset: [484, 0] }}
                  transition={{ repeat: Infinity, duration: 2.3 + idx * 0.22, ease: 'linear' }}
                />
              </g>
            ))}
          </svg>

          {/* Floating Translucent Glass Focal Pill (No boxy robot!) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -52%)',
              padding: '14px 22px',
              borderRadius: 99,
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(18px)',
              border: '1.5px solid rgba(37, 99, 235, 0.34)',
              boxShadow: '0 18px 46px rgba(37, 99, 235, 0.22)',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 16.5, fontWeight: 800, color: '#0B1324' }}>
              <SlidersHorizontal size={17} color="#2563EB" />
              AI Engine + Exact Rules
            </div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: '#2563EB', marginTop: 2 }}>
              Reads fine print &middot; Calculates caps
            </div>
          </motion.div>
        </div>

        {/* Right: 3 Clean Aligned Outputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, zIndex: 4 }}>
          {CLARITY_CARDS.map((c, idx) => (
            <motion.div
              key={c.title}
              className="glass-card"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.32 + idx * 0.1 }}
              style={{
                padding: '20px 22px',
                borderRadius: 18,
                borderLeft: '6px solid #059669',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <CheckCircle2 size={26} color="#059669" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 18.5, fontWeight: 800, color: 'var(--ink)' }}>{c.title}</div>
                <div className="mono" style={{ fontSize: 13.5, fontWeight: 700, color: '#059669', marginTop: 2 }}>
                  {c.tag}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
