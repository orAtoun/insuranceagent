import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Copy, Coins } from 'lucide-react';

export const Slide3Market: React.FC = () => {
  return (
    <div>
      <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
        <TrendingUp size={14} />
        04 · Market &amp; Financial Leakage
      </motion.div>

      <motion.h1
        className="slide-h1"
        style={{ marginBottom: 28 }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Pay <span className="serif-accent">twice.</span> Claim half.
      </motion.h1>

      {/* Top Row: 3 Verified Monumental Data Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, marginBottom: 22 }}>
        {/* Card 1: ₪17.9B Market */}
        <motion.div
          className="dark-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <div>
            <div style={{ fontSize: 62, fontWeight: 800, letterSpacing: '-0.04em', color: '#38BDF8', lineHeight: 1 }}>
              ₪17.9B
            </div>
            <div style={{ fontSize: 18.5, fontWeight: 700, color: '#F8FAFC', marginTop: 10 }}>
              Israel private health market
            </div>
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', height: 11, borderRadius: 99, overflow: 'hidden', gap: 3 }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '57%' }}
                transition={{ duration: 0.8, delay: 0.3 }}
                style={{ background: '#38BDF8', borderRadius: '99px 0 0 99px' }}
              />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '43%' }}
                transition={{ duration: 0.8, delay: 0.45 }}
                style={{ background: '#6366F1', borderRadius: '0 99px 99px 0' }}
              />
            </div>
            <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8', marginTop: 8 }}>
              <span>57% Personal · 43% Work</span>
              <span>CMA 2024</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2: >90% of Private Holders ALSO Hold HMO Supplemental */}
        <motion.div
          className="dark-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
            <div>
              <div style={{ fontSize: 62, fontWeight: 800, letterSpacing: '-0.04em', color: '#60A5FA', lineHeight: 1 }}>
                &gt;90%
              </div>
              <div style={{ fontSize: 18.5, fontWeight: 700, color: '#F8FAFC', marginTop: 10, lineHeight: 1.25 }}>
                of private holders also pay for HMO plans
              </div>
            </div>
            <svg width="78" height="54" viewBox="0 0 86 58" style={{ flexShrink: 0 }}>
              <motion.circle
                cx="30"
                cy="29"
                r="22"
                fill="rgba(56, 189, 248, 0.32)"
                stroke="#38BDF8"
                strokeWidth="2"
                animate={{ cx: [24, 33, 30] }}
                transition={{ duration: 1.2, delay: 0.35 }}
              />
              <motion.circle
                cx="54"
                cy="29"
                r="22"
                fill="rgba(99, 102, 241, 0.38)"
                stroke="#818CF8"
                strokeWidth="2"
                animate={{ cx: [60, 51, 54] }}
                transition={{ duration: 1.2, delay: 0.35 }}
              />
            </svg>
          </div>
          <div className="mono" style={{ fontSize: 12, color: '#94A3B8', marginTop: 18 }}>
            Maccabi Gold / Clalit &middot; State Comptroller
          </div>
        </motion.div>

        {/* Card 3: ₪1.5B/yr Wasted on Overlapping Coverage */}
        <motion.div
          className="dark-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            padding: '26px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderColor: 'rgba(245, 158, 11, 0.35)',
          }}
        >
          <div>
            <div style={{ fontSize: 62, fontWeight: 800, letterSpacing: '-0.04em', color: '#FBBF24', lineHeight: 1 }}>
              ₪1.5B
            </div>
            <div style={{ fontSize: 18.5, fontWeight: 700, color: '#FEF3C7', marginTop: 10 }}>
              Wasted / yr on overlap
            </div>
          </div>

          <div className="mono" style={{ fontSize: 12.5, color: '#FDE68A', marginTop: 20 }}>
            ₪1,300–₪2,000 / family &middot; Ministry of Finance
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Two Verified Financial Leak Banners */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        <motion.div
          className="dark-card"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45 }}
          style={{
            padding: '22px 26px',
            borderColor: 'rgba(245, 158, 11, 0.4)',
            background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.16) 0%, rgba(15, 25, 48, 0.85) 100%)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 15,
              background: 'rgba(245, 158, 11, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FBBF24',
              flexShrink: 0,
            }}
          >
            <Copy size={26} />
          </div>
          <div>
            <div style={{ fontSize: 21, fontWeight: 800, color: '#FEF3C7' }}>
              Leak 1 · Double Spend
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 600, color: '#CBD5E1', marginTop: 4 }}>
              <strong>1 in 3</strong> carry 2+ commercial policies &middot; Pay twice, collect once
            </div>
          </div>
        </motion.div>

        <motion.div
          className="dark-card"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.54 }}
          style={{
            padding: '22px 26px',
            borderColor: 'rgba(234, 88, 12, 0.44)',
            background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.18) 0%, rgba(15, 25, 48, 0.85) 100%)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 15,
              background: 'rgba(234, 88, 12, 0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FB923C',
              flexShrink: 0,
            }}
          >
            <Coins size={26} />
          </div>
          <div>
            <div style={{ fontSize: 21, fontWeight: 800, color: '#FFEDD5' }}>
              Leak 2 · Unclaimed Reimbursements
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 600, color: '#CBD5E1', marginTop: 4 }}>
              Only <strong>~₪9B of ₪17.9B</strong> paid back (CMA) &middot; 2.9 kids &middot; 7 visits/yr
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
