import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Baby,
  Calculator,
  FileText,
  Receipt,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';

const OVERLOAD_CARDS = [
  {
    id: 'mri',
    icon: Activity,
    title: 'Child Knee MRI',
    sub: '₪1,800 · Covered?',
    color: '#EA580C',
    bg: '#FFF7ED',
    border: 'rgba(234,88,12,0.34)',
    top: '0%',
    left: '2%',
    rot: -4,
    delay: 0.1,
    yFloat: [-5, 6],
  },
  {
    id: 'preg',
    icon: Baby,
    title: '12 Pregnancy Tests',
    sub: 'Which policy pays?',
    color: '#7C3AED',
    bg: '#F5F3FF',
    border: 'rgba(124,58,237,0.3)',
    top: '2%',
    right: '0%',
    rot: 4,
    delay: 0.22,
    yFloat: [6, -5],
  },
  {
    id: 'pdf',
    icon: FileText,
    title: '84-Page Policy PDF',
    sub: 'Fine print & riders',
    color: '#4F46E5',
    bg: '#EEF2FF',
    border: 'rgba(79,70,229,0.28)',
    top: '33%',
    left: '-4%',
    rot: -5,
    delay: 0.34,
    yFloat: [-6, 5],
  },
  {
    id: 'apps',
    icon: Smartphone,
    title: '4 Separate Apps',
    sub: 'Maccabi · Harel · Work',
    color: '#0EA5E9',
    bg: '#F0F9FF',
    border: 'rgba(14,165,233,0.32)',
    top: '35%',
    right: '-3%',
    rot: 3,
    delay: 0.44,
    yFloat: [5, -6],
  },
  {
    id: 'calc',
    icon: Calculator,
    title: '₪1,100 / month',
    sub: '3 overlapping bills',
    color: '#2563EB',
    bg: '#EFF6FF',
    border: 'rgba(37,99,235,0.28)',
    bottom: '12%',
    left: '0%',
    rot: 3,
    delay: 0.54,
    yFloat: [-5, 5],
  },
  {
    id: 'excl',
    icon: ShieldAlert,
    title: 'Hidden Exclusion',
    sub: 'Pre-existing override',
    color: '#D97706',
    bg: '#FFFBEB',
    border: 'rgba(217,119,6,0.35)',
    bottom: '11%',
    right: '1%',
    rot: -3,
    delay: 0.64,
    yFloat: [5, -5],
  },
  {
    id: 'ot',
    icon: Receipt,
    title: 'OT Receipt · ₪380',
    sub: 'Referral missing?',
    color: '#059669',
    bg: '#ECFDF5',
    border: 'rgba(5,150,105,0.3)',
    bottom: '-5%',
    left: '28%',
    rot: -2,
    delay: 0.72,
    yFloat: [-4, 4],
  },
];

export const Slide1Hook: React.FC<{ onNext: () => void }> = () => {
  const [annualCount, setAnnualCount] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1100;
    const target = 13200;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setAnnualCount(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.15fr', gap: 38, alignItems: 'center' }}>
      {/* Left: Crystal-Clear English Headline + Spend Card */}
      <div>
        <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
          <span className="pulse-dot" />
          02 · The Reality
        </motion.div>

        <motion.h1
          className="slide-h1"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          style={{ marginBottom: 24 }}
        >
          Paying a fortune.
          <br />
          Still <span className="serif-accent">guessing</span> what’s covered.
        </motion.h1>

        {/* Big Spend Breakdown Pill */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          style={{ padding: '22px 26px', maxWidth: 460 }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 14 }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                background: 'linear-gradient(120deg, #0B1324 0%, #1D4ED8 60%, #0EA5E9 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              ₪{annualCount.toLocaleString()}
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#64748B' }}>/ year</span>
          </div>

          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>
            1 Israeli family &middot; 2 parents + 3 kids
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="agent-pill">Maccabi Gold · ₪366</span>
            <span className="agent-pill">Private · ₪645</span>
            <span className="agent-pill">Work Plan · ₪90</span>
          </div>
        </motion.div>
      </div>

      {/* Right: Overwhelmed Mom (Noa) Surrounded by 7 Chaotic Cards */}
      <div style={{ position: 'relative', height: 495, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Swirling Stress Orbit Rings */}
        <svg
          viewBox="0 0 500 495"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <motion.circle
            cx="250"
            cy="240"
            r="185"
            fill="none"
            stroke="rgba(37, 99, 235, 0.14)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
            style={{ transformOrigin: '250px 240px' }}
          />
          <motion.circle
            cx="250"
            cy="240"
            r="122"
            fill="rgba(37, 99, 235, 0.04)"
            stroke="rgba(234, 88, 12, 0.22)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
            style={{ transformOrigin: '250px 240px' }}
          />
        </svg>

        {/* Central Illustrated Character: Overwhelmed Mom (Noa) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          style={{
            position: 'relative',
            zIndex: 4,
            width: 184,
            height: 184,
            borderRadius: '50%',
            background: 'linear-gradient(160deg, #FFFFFF 0%, #EFF6FF 100%)',
            border: '2px solid rgba(37, 99, 235, 0.24)',
            boxShadow: '0 24px 60px rgba(37, 99, 235, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg viewBox="0 0 180 180" width="166" height="166">
            <circle cx="90" cy="94" r="68" fill="#DBEAFE" opacity="0.55" />
            {/* Back Hair (Long Hair - Woman) */}
            <path
              d="M52 78 C50 42, 72 34, 90 34 C108 34, 130 42, 128 78 L132 126 C120 132, 60 132, 48 126 Z"
              fill="#312E81"
            />
            {/* Shoulders / Top */}
            <path
              d="M38 164 C40 128, 62 118, 90 118 C118 118, 140 128, 142 164 Z"
              fill="#2563EB"
            />
            <path d="M76 119 Q90 132 104 119" fill="none" stroke="#BFDBFE" strokeWidth="3" strokeLinecap="round" />
            {/* Neck */}
            <rect x="81" y="99" width="18" height="22" rx="8" fill="#FCD5B5" />
            {/* Face */}
            <circle cx="90" cy="76" r="27" fill="#FDE0C6" />
            {/* Front Bangs / Hair Sweep */}
            <path
              d="M62 72 C65 48, 86 44, 102 48 C114 52, 118 62, 118 72 C108 60, 96 57, 83 59 C72 60, 66 66, 62 72 Z"
              fill="#312E81"
            />
            {/* Stressed Eyebrows & Eyes */}
            <path d="M75 70 L83 67" stroke="#334155" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M105 70 L97 67" stroke="#334155" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="80" cy="77" r="2.7" fill="#0F172A" />
            <circle cx="100" cy="77" r="2.7" fill="#0F172A" />
            {/* Worried Mouth */}
            <path d="M83 91 Q90 86 97 91" fill="none" stroke="#7C2D12" strokeWidth="2.3" strokeLinecap="round" />
            {/* Phone in Hand */}
            <rect x="112" y="102" width="22" height="34" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <rect x="116" y="108" width="14" height="19" rx="2" fill="#38BDF8" opacity="0.38" />
            {/* Floating Stress Question Marks */}
            <motion.text
              x="36"
              y="52"
              fill="#EA580C"
              fontSize="24"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans"
              animate={{ y: [52, 44, 52], opacity: [0.65, 1, 0.65] }}
              transition={{ repeat: Infinity, duration: 2.1 }}
            >
              ?
            </motion.text>
            <motion.text
              x="130"
              y="48"
              fill="#2563EB"
              fontSize="20"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans"
              animate={{ y: [48, 40, 48], opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 2.4, delay: 0.4 }}
            >
              ?
            </motion.text>
          </svg>
        </motion.div>

        {/* 7 Dense Floating Overload Cards */}
        {OVERLOAD_CARDS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.78, rotate: item.rot }}
              animate={{ opacity: 1, scale: 1, rotate: item.rot, y: item.yFloat }}
              transition={{
                opacity: { duration: 0.4, delay: item.delay },
                scale: { duration: 0.4, delay: item.delay },
                y: { repeat: Infinity, repeatType: 'reverse', duration: 2.9 + item.delay, ease: 'easeInOut' },
              }}
              style={{
                position: 'absolute',
                top: item.top,
                bottom: item.bottom,
                left: item.left,
                right: item.right,
                zIndex: 6,
                background: 'rgba(255,255,255,0.96)',
                backdropFilter: 'blur(12px)',
                border: `1.5px solid ${item.border}`,
                borderRadius: 15,
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                boxShadow: '0 14px 30px rgba(15, 23, 42, 0.09)',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: item.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: item.color,
                  flexShrink: 0,
                }}
              >
                <Icon size={19} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.15 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-muted)', marginTop: 2 }}>
                  {item.sub}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
