import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Minus, Compass, ShieldCheck } from 'lucide-react';

type Status = 'yes' | 'no' | 'partial';

interface Row {
  name: string;
  sub: string;
  highlight?: boolean;
  cols: [Status, Status, Status, Status];
}

const ROWS: Row[] = [
  {
    name: 'Insurer Apps',
    sub: 'Harel, Phoenix, Migdal',
    cols: ['no', 'no', 'partial', 'no'],
  },
  {
    name: 'Har HaBituach',
    sub: 'Government portal',
    cols: ['no', 'no', 'no', 'yes'],
  },
  {
    name: 'Human Agents',
    sub: 'Commission-based brokers',
    cols: ['partial', 'partial', 'no', 'no'],
  },
  {
    name: 'Rights-Recovery Firms',
    sub: 'High % contingency fee',
    cols: ['no', 'partial', 'partial', 'no'],
  },
  {
    name: 'CoverOS',
    sub: 'Independent family insurance OS',
    highlight: true,
    cols: ['yes', 'yes', 'yes', 'yes'],
  },
];

const HEADERS = [
  'All Policies (Incl. HMO)',
  'Reads Fine Print & Exclusions',
  'Claims & Cap Tracking',
  'Zero Commissions',
];

const StatusBadge: React.FC<{ status: Status; highlight?: boolean }> = ({ status, highlight }) => {
  if (status === 'yes') {
    return (
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: highlight ? 'rgba(255,255,255,0.22)' : '#ECFDF5',
          color: highlight ? '#FFFFFF' : '#059669',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: highlight ? '1.5px solid rgba(255,255,255,0.45)' : '1.5px solid #A7F3D0',
        }}
      >
        <Check size={20} strokeWidth={3} />
      </div>
    );
  }
  if (status === 'partial') {
    return (
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: '#FFFBEB',
          color: '#D97706',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1.5px solid #FDE68A',
        }}
      >
        <Minus size={20} strokeWidth={3} />
      </div>
    );
  }
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 10,
        background: '#FEF2F2',
        color: '#DC2626',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1.5px solid #FECACA',
      }}
    >
      <X size={20} strokeWidth={3} />
    </div>
  );
};

export const Slide4Alternatives: React.FC = () => {
  return (
    <div>
      <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
        <Compass size={14} />
        05 · Why Existing Tools Fail
      </motion.div>

      <motion.h1 className="slide-h1" style={{ marginBottom: 24 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        No tool works for <span className="serif-accent">the family.</span>
      </motion.h1>

      {/* Ultra-Clear Visual Comparison Grid (3-second comprehension) */}
      <div className="glass-card" style={{ padding: '22px 26px', overflow: 'hidden' }}>
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.45fr repeat(4, 1fr)',
            gap: 12,
            alignItems: 'center',
            padding: '0 18px 16px 18px',
            borderBottom: '1.5px solid #E2E8F0',
          }}
        >
          <div className="mono" style={{ fontSize: 13, fontWeight: 800, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
            Current Option
          </div>
          {HEADERS.map((h) => (
            <div
              key={h}
              style={{
                textAlign: 'center',
                fontSize: 14.5,
                fontWeight: 800,
                color: 'var(--ink)',
                lineHeight: 1.25,
              }}
            >
              {h}
            </div>
          ))}
        </div>

        {/* Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
          {ROWS.map((r, idx) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.08 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.45fr repeat(4, 1fr)',
                gap: 12,
                alignItems: 'center',
                padding: r.highlight ? '16px 18px' : '13px 18px',
                borderRadius: 16,
                background: r.highlight
                  ? 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 55%, #4F46E5 100%)'
                  : '#FFFFFF',
                color: r.highlight ? '#FFFFFF' : 'var(--ink)',
                border: r.highlight ? 'none' : '1.5px solid #E2E8F0',
                boxShadow: r.highlight ? '0 16px 38px rgba(37, 99, 235, 0.34)' : 'none',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: r.highlight ? 20 : 18, fontWeight: 800 }}>
                  {r.highlight && <ShieldCheck size={21} />}
                  {r.name}
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: r.highlight ? 'rgba(255,255,255,0.88)' : 'var(--ink-muted)',
                    marginTop: 2,
                  }}
                >
                  {r.sub}
                </div>
              </div>

              {r.cols.map((status, cIdx) => (
                <div key={cIdx} style={{ textAlign: 'center' }}>
                  <StatusBadge status={status} highlight={r.highlight} />
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
