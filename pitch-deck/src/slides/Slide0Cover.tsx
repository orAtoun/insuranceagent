import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';

export const Slide0Cover: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  return (
    <div style={{ position: 'relative', textAlign: 'center', padding: '16px 0' }}>
      {/* Subtle Flowing Silk Wave Background Motif (Wonderful / ElevenLabs elegance) */}
      <svg
        viewBox="0 0 1100 320"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -52%)',
          width: '108%',
          height: 340,
          pointerEvents: 'none',
          opacity: 0.42,
        }}
      >
        <defs>
          <linearGradient id="coverWave1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="30%" stopColor="#2563EB" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#0EA5E9" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="coverWave2" x1="0%" y1="0%" x2="100%" y2="0%">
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
            stroke={i % 2 === 0 ? 'url(#coverWave1)' : 'url(#coverWave2)'}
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
            width: 68,
            height: 68,
            borderRadius: 20,
            background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 55%, #4F46E5 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 20px 48px rgba(37, 99, 235, 0.34)',
            marginBottom: 26,
          }}
        >
          {/* Custom Geometric CoverOS Shield-Layer Emblem */}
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

        <motion.div
          className="kicker"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: 13.5, marginBottom: 16 }}
        >
          <span className="pulse-dot" />
          MBA AI Product Strategy &middot; Elevator Pitch
        </motion.div>

        <motion.h1
          className="slide-h1"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.55 }}
          style={{ fontSize: 'clamp(54px, 6.8vw, 88px)', marginBottom: 18 }}
        >
          Cover<span className="serif-accent">OS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          style={{
            fontSize: 'clamp(20px, 2.1vw, 28px)',
            fontWeight: 500,
            color: 'var(--ink-secondary)',
            marginBottom: 42,
            letterSpacing: '-0.015em',
          }}
        >
          The AI operating system for family health insurance.
        </motion.p>

        {/* Team + Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '13px 22px',
              borderRadius: 99,
              background: 'rgba(255, 255, 255, 0.88)',
              border: '1.5px solid var(--border-strong)',
              fontSize: 16,
              fontWeight: 700,
              color: 'var(--ink)',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
            }}
          >
            <Users size={18} color="#2563EB" />
            Sergey &nbsp;&middot;&nbsp; Yuval &nbsp;&middot;&nbsp; Or
          </div>

          <button
            onClick={onNext}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '14px 26px',
              borderRadius: 99,
              border: 'none',
              background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 14px 32px rgba(37, 99, 235, 0.34)',
            }}
          >
            Start Pitch
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </div>
  );
};
