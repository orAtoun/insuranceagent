import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, ArrowRight, Compass, Check } from 'lucide-react';
import { Avatar, PersonId } from './avatars';

const FOUNDERS: { id: PersonId; name: string; role: string; color: string }[] = [
  { id: 'or', name: 'Or', role: 'Product', color: '#2563EB' },
  { id: 'yuval', name: 'Yuval', role: 'Finance', color: '#0EA5E9' },
  { id: 'sergey', name: 'Sergey', role: 'GCP Sales', color: '#4F46E5' },
];

const Pillar: React.FC<{
  idx: number;
  badge: string;
  title: string;
  color: string;
  bg: string;
  children: React.ReactNode;
}> = ({ idx, badge, title, color, bg, children }) => (
  <motion.div
    className="glass-card"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 + idx * 0.12 }}
    style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}
  >
    <span className="mono" style={{ alignSelf: 'flex-start', fontSize: 12, fontWeight: 800, color, background: bg, padding: '4px 11px', borderRadius: 99 }}>
      {badge}
    </span>
    <div style={{ fontSize: 21, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.15 }}>{title}</div>
    {children}
  </motion.div>
);

const Points: React.FC<{ items: string[]; color: string }> = ({ items, color }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    {items.map((t) => (
      <div key={t} style={{ display: 'flex', gap: 8, fontSize: 14.2, fontWeight: 600, color: 'var(--ink-secondary)', lineHeight: 1.38 }}>
        <Check size={16} strokeWidth={3} color={color} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>{t}</span>
      </div>
    ))}
  </div>
);

export const Slide7Vision: React.FC = () => {
  return (
    <div>
      <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
        <Compass size={14} />
        07 · Why Us &amp; Vision
      </motion.div>

      <motion.h1 className="slide-h1" style={{ marginBottom: 26 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        Why us, and where we’re going
      </motion.h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginBottom: 20 }}>
        <Pillar idx={0} badge="THE TEAM" title="Product + Finance + Sales" color="#2563EB" bg="#EFF6FF">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginTop: 2 }}>
            {FOUNDERS.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                style={{ flex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                <Avatar who={f.id} mood="happy" size={58} ring={f.color} ringWidth={2} shadow={false} />
                <div style={{ fontSize: 14.5, fontWeight: 800, color: 'var(--ink)', marginTop: 6, lineHeight: 1.1 }}>{f.name}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: f.color, marginTop: 2, whiteSpace: 'nowrap' }}>{f.role}</div>
              </motion.div>
            ))}
          </div>
        </Pillar>

        <Pillar idx={1} badge="BUSINESS MODEL" title="Zero Commission Conflict" color="#059669" bg="#ECFDF5">
          <Points
            color="#059669"
            items={[
              'Family subscription or employer benefit',
              'No insurer kickbacks — always on the family’s side',
            ]}
          />
        </Pillar>

        <Pillar idx={2} badge="HEAD START" title="Already Built & Tested" color="#4F46E5" bg="#EEF2FF">
          <Points
            color="#4F46E5"
            items={[
              'Working bilingual prototype (Hebrew + English)',
              'Tested on real Migdal, Phoenix & Maccabi Sheli policies',
            ]}
          />
        </Pillar>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        style={{
          borderRadius: 20,
          padding: '16px 24px',
          background: '#0B1324',
          color: '#FFFFFF',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
                  }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(56,189,248,0.24)', padding: '8px 12px', borderRadius: 12, fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap' }}>
            <HeartPulse size={17} color="#7DD3FC" />
            Now: Use existing health plans
          </div>
          <ArrowRight size={17} color="#7DD3FC" />
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(255,255,255,0.12)', padding: '8px 12px', borderRadius: 12, fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap' }}>
            Next: Scan &amp; match better policies
          </div>
          <ArrowRight size={17} color="#7DD3FC" />
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(255,255,255,0.12)', padding: '8px 12px', borderRadius: 12, fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap' }}>
            Then: Travel · Home · Car
          </div>
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.1 }}>CoverOS</div>
          <div style={{ fontSize: 13, color: '#BAE6FD', marginTop: 2, whiteSpace: 'nowrap' }}>Or &middot; Yuval &middot; Sergey</div>
        </div>
      </motion.div>
    </div>
  );
};
