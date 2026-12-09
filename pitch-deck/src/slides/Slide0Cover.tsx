import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Avatar, PersonId } from './avatars';

const TEAM: { id: PersonId; name: string; role: string; color: string }[] = [
  { id: 'or', name: 'Or', role: 'Product Management', color: '#2563EB' },
  { id: 'yuval', name: 'Yuval', role: 'Finance', color: '#0EA5E9' },
  { id: 'sergey', name: 'Sergey', role: 'Sales · Google Cloud', color: '#4F46E5' },
];

export const Slide0Cover: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  // Unique gradient ids: the live deck and the print copy both render this slide
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const w1 = `coverWave1-${uid}`;
  const w2 = `coverWave2-${uid}`;
  return (
    <div style={{ position: 'relative', textAlign: 'center', padding: '12px 0' }}>
      {/* Subtle Flowing Silk Wave Background Motif */}
      <svg
        className="cover-wave"
        viewBox="0 0 1100 320"
        style={{
          position: 'absolute',
          top: '48%',
          left: '50%',
          transform: 'translate(-50%, -52%)',
          width: '108%',
          height: 340,
          pointerEvents: 'none',
          opacity: 0.25,
        }}
      >
        <defs>
          <linearGradient id={w1} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="30%" stopColor="#2563EB" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#0EA5E9" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={w2} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
            <stop offset="35%" stopColor="#0EA5E9" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#4F46E5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.path
            key={i}
            d={`M -40 ${160 + (i - 2) * 26} C 260 ${70 + i * 32}, 520 ${260 - i * 28}, 820 ${130 + i * 18} S 1060 ${170 - i * 15}, 1140 ${155 + (i - 2) * 20}`}
            fill="none"
            stroke={i % 2 === 0 ? `url(#${w1})` : `url(#${w2})`}
            strokeWidth={2.2 - i * 0.2}
            animate={{
              d: [
                `M -40 ${160 + (i - 2) * 26} C 260 ${70 + i * 32}, 520 ${260 - i * 28}, 820 ${130 + i * 18} S 1060 ${170 - i * 15}, 1140 ${155 + (i - 2) * 20}`,
                `M -40 ${150 + (i - 2) * 20} C 280 ${230 - i * 26}, 540 ${85 + i * 26}, 820 ${190 - i * 16} S 1050 ${135 + i * 16}, 1140 ${165 + (i - 2) * 22}`,
                `M -40 ${160 + (i - 2) * 26} C 260 ${70 + i * 32}, 520 ${260 - i * 28}, 820 ${130 + i * 18} S 1060 ${170 - i * 15}, 1140 ${155 + (i - 2) * 20}`,
              ],
            }}
            transition={{ repeat: Infinity, duration: 9 + i * 1.4, ease: 'easeInOut' }}
          />
        ))}
      </svg>

      {/* Center Content */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          style={{
            width: 66,
            height: 66,
            borderRadius: 20,
            background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 55%, #4F46E5 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 6px 18px rgba(37, 99, 235, 0.18)',
            marginBottom: 22,
          }}
        >
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
            <path
              d="M18 4L30 9V17.5C30 24.4 24.9 30.2 18 32C11.1 30.2 6 24.4 6 17.5V9L18 4Z"
              stroke="white"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 18L16.3 21.8L24 14"
              stroke="white"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        <motion.h1
          className="slide-h1"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.55 }}
          style={{ fontSize: 'clamp(54px, 6.8vw, 86px)', marginBottom: 14 }}
        >
          Cover<span className="serif-accent">OS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26 }}
          style={{
            fontSize: 'clamp(19px, 2.0vw, 26px)',
            fontWeight: 500,
            color: 'var(--ink-secondary)',
            marginBottom: 34,
            letterSpacing: '-0.015em',
          }}
        >
          The independent AI assistant for family health insurance.
        </motion.p>

        {/* Clean 3-Founder Intro Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36 }}
          style={{
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: 28,
          }}
        >
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 + i * 0.1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '9px 20px 9px 10px',
                borderRadius: 99,
                background: 'rgba(255, 255, 255, 0.94)',
                border: '1.5px solid var(--border-strong)',
                boxShadow: '0 10px 26px rgba(15, 23, 42, 0.06)',
                textAlign: 'left',
              }}
            >
              <Avatar who={m.id} mood="happy" size={48} ring={m.color} ringWidth={2} shadow={false} />
              <div>
                <div style={{ fontSize: 16.5, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.1 }}>{m.name}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: m.color, marginTop: 3 }}>{m.role}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          className="screen-only"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.46 }}
          onClick={onNext}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '13px 26px',
            borderRadius: 99,
            border: 'none',
            background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)',
            color: '#fff',
            fontSize: 15.5,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: 'none',
          }}
        >
          Start Pitch
          <ArrowRight size={18} />
        </motion.button>
      </div>
    </div>
  );
};
