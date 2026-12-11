import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareText, Receipt, BarChart3, CalendarDays, ShieldCheck, FolderOpen } from 'lucide-react';

/* The 4 core jobs from the PRD: 2 built now (P0), 2 next (P1) — each tied to Noa's family */
const NOW = [
  {
    icon: MessageSquareText,
    title: 'Ask before you pay',
    body: 'Plain-language answers with the exact policy clause.',
    example: '“Who pays for Uri’s specialist — and in what order?”',
  },
  {
    icon: Receipt,
    title: 'Claim in a minute',
    body: 'Checks the documents, calculates the refund, you approve.',
    example: 'Uri’s ₪1,800 receipt → ₪1,500 back',
  },
];

const NEXT = [
  {
    icon: BarChart3,
    title: 'Track & audit',
    body: 'Make sure the money arrives, and spot overlapping or unnecessary cover.',
    example: '“Are we paying twice for the same cover?”',
  },
  {
    icon: CalendarDays,
    title: 'Plan big events',
    body: 'Pregnancy or surgery: which plan pays for each step.',
    example: '“We’re expecting — which plan pays for each test?”',
  },
];

const Card: React.FC<{ item: (typeof NOW)[number]; idx: number; next?: boolean }> = ({ item, idx, next }) => {
  const Icon = item.icon;
  const accent = next ? '#64748B' : '#2563EB';
  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + idx * 0.08 }}
      style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 10, background: next ? 'rgba(248,250,252,0.9)' : undefined }}
    >
      <Icon size={22} color={accent} />
      <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.2 }}>{item.title}</div>
      <div style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--ink-secondary)', lineHeight: 1.45 }}>{item.body}</div>
      <div
        style={{
          marginTop: 'auto',
          paddingTop: 10,
          borderTop: '1px solid var(--border)',
          fontSize: 13.5,
          fontWeight: 600,
          color: next ? 'var(--ink-muted)' : '#1D4ED8',
          lineHeight: 1.4,
        }}
      >
        {item.example}
      </div>
    </motion.div>
  );
};

const GroupLabel: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <div
    className="mono"
    style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color, marginBottom: 10 }}
  >
    {children}
  </div>
);

export const Slide5Solution: React.FC = () => (
  <div>
    <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
      <ShieldCheck size={14} />
      05 · The Solution
    </motion.div>
    <motion.h1 className="slide-h1" style={{ marginBottom: 10 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      What CoverOS does
    </motion.h1>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      style={{ fontSize: 18, fontWeight: 500, color: 'var(--ink-secondary)', marginBottom: 24 }}
    >
      The family uploads all its policies once. CoverOS turns them into four simple tools.
    </motion.div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <div>
        <GroupLabel color="#2563EB">Now · built and tested</GroupLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {NOW.map((it, i) => (
            <Card key={it.title} item={it} idx={i} />
          ))}
        </div>
      </div>
      <div>
        <GroupLabel color="#64748B">Next</GroupLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {NEXT.map((it, i) => (
            <Card key={it.title} item={it} idx={i + 2} next />
          ))}
        </div>
      </div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      style={{
        marginTop: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 14.5,
        fontWeight: 600,
        color: 'var(--ink-secondary)',
      }}
    >
      <FolderOpen size={18} color="#64748B" />
      One shared family policy library · AI reads the fine print · code checks dates, caps and amounts · you approve every claim
    </motion.div>
  </div>
);
