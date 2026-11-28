import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquareText,
  Receipt,
  Radar,
  CalendarClock,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Bell,
  Sparkles,
  Clock,
  Send,
  Wallet,
} from 'lucide-react';

const MODES = [
  { id: 'qa', label: '1. Instant Q&A', icon: MessageSquareText },
  { id: 'tracking', label: '2. Claims & History', icon: Receipt },
  { id: 'audit', label: '3. Audit & Alerts', icon: Radar },
  { id: 'calendar', label: '4. Event Planner', icon: CalendarClock },
] as const;

type ModeId = (typeof MODES)[number]['id'];

export const Slide6Product: React.FC = () => {
  const [active, setActive] = useState<ModeId>('qa');

  return (
    <div>
      {/* Header + 4 Big Mode Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18, marginBottom: 22 }}>
        <div>
          <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
            <Sparkles size={14} />
            07 · Product in Motion
          </motion.div>
          <motion.h1
            className="slide-h1"
            style={{ fontSize: 'clamp(34px, 3.8vw, 52px)' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            One workspace. <span className="serif-accent">Four superpowers.</span>
          </motion.h1>
        </div>

        <div
          style={{
            display: 'inline-flex',
            background: 'rgba(255,255,255,0.92)',
            border: '1.5px solid var(--border-strong)',
            borderRadius: 14,
            padding: 5,
            gap: 5,
          }}
        >
          {MODES.map((m) => {
            const Icon = m.icon;
            const sel = active === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 15px',
                  borderRadius: 10,
                  border: 'none',
                  background: sel ? 'linear-gradient(135deg, #2563EB, #0EA5E9)' : 'transparent',
                  color: sel ? '#fff' : 'var(--ink)',
                  fontSize: 14.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                <Icon size={17} />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Oversized Visual Demo Stage */}
      <div className="glass-card" style={{ minHeight: 430, padding: '32px 36px', display: 'flex', alignItems: 'center' }}>
        <AnimatePresence mode="wait">
          {/* MODE 1: INSTANT Q&A (100% Pure English) */}
          {active === 'qa' && (
            <motion.div
              key="qa"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              style={{ width: '100%', display: 'grid', gridTemplateColumns: '0.8fr 1.28fr', gap: 36, alignItems: 'center' }}
            >
              <div>
                <span className="agent-pill" style={{ marginBottom: 16 }}>
                  <span className="pulse-dot" />
                  P0 · Cited Q&amp;A
                </span>
                <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.025em', marginBottom: 18 }}>
                  Ask before you pay.
                  <br />
                  <span style={{ color: '#2563EB' }}>Catch every trap.</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <span className="agent-pill">Exact Page Citation</span>
                  <span className="agent-pill coral">Exclusion Guard</span>
                  <span className="agent-pill emerald">Cross-Policy Route</span>
                </div>
              </div>

              {/* Clean Oversized English Chat Visual */}
              <div style={{ background: '#F8FAFC', border: '1.5px solid #CBD5E1', borderRadius: 20, padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
                  <div
                    style={{
                      background: '#2563EB',
                      color: '#fff',
                      padding: '13px 20px',
                      borderRadius: '18px 18px 4px 18px',
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    “Child knee MRI (₪1,800) — are we covered?”
                  </div>
                </div>

                {/* Live AI Trace Bar */}
                <div
                  className="mono"
                  style={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: '#2563EB',
                    background: 'rgba(37,99,235,0.08)',
                    borderRadius: 10,
                    padding: '9px 14px',
                    marginBottom: 16,
                  }}
                >
                  ✓ 3 Family Policies Scanned &nbsp;·&nbsp; ⚠ 2021 Knee Exclusion Found
                </div>

                {/* Big Visual Verdict */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, alignItems: 'center' }}>
                  <div style={{ background: '#FFF7ED', border: '2px solid #FB923C', borderRadius: 16, padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#C2410C', fontWeight: 800, fontSize: 16.5 }}>
                      <AlertTriangle size={19} />
                      Blocked on Personal
                    </div>
                    <div className="mono" style={{ fontSize: 13, color: '#9A3412', marginTop: 6 }}>
                      Addendum · Knee Exclusion
                    </div>
                  </div>

                  <ArrowRight size={24} color="#2563EB" />

                  <div style={{ background: '#ECFDF5', border: '2px solid #34D399', borderRadius: 16, padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#047857', fontWeight: 800, fontSize: 16.5 }}>
                      <CheckCircle2 size={19} />
                      Use Dad’s Work Plan
                    </div>
                    <div className="mono" style={{ fontSize: 13, color: '#065F46', marginTop: 6 }}>
                      No exclusions · §4.2 p.14
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* MODE 2: CONSUMER CLAIMS TRACKER & BENEFIT WALLET (No sales KPIs!) */}
          {active === 'tracking' && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              style={{ width: '100%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
                <div>
                  <span className="agent-pill emerald" style={{ marginBottom: 10 }}>
                    P0/P1 · Claims &amp; Benefit Wallet
                  </span>
                  <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.025em' }}>
                    One place for every receipt, claim, and <span style={{ color: '#059669' }}>bank payout.</span>
                  </div>
                </div>

                {/* Simple Household Remaining Benefits Pill */}
                <div style={{ display: 'flex', gap: 12 }}>
                  {[
                    { label: 'Specialists Left', val: '2 of 4', pct: 50, color: '#2563EB' },
                    { label: 'Child OT Used', val: '10 of 12', pct: 83, color: '#D97706' },
                  ].map((b) => (
                    <div
                      key={b.label}
                      style={{
                        background: '#F8FAFC',
                        border: '1.5px solid #CBD5E1',
                        borderRadius: 14,
                        padding: '10px 16px',
                        minWidth: 168,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700, marginBottom: 6 }}>
                        <span>{b.label}</span>
                        <span className="mono" style={{ color: b.color }}>{b.val}</span>
                      </div>
                      <div style={{ height: 8, background: '#E2E8F0', borderRadius: 99, overflow: 'hidden' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${b.pct}%` }}
                          transition={{ duration: 0.7 }}
                          style={{ height: '100%', background: b.color, borderRadius: 99 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean 3-Column Claim Lifecycle Board: Ready → Waiting on Bank → Paid History */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
                {[
                  {
                    stage: 'Ready to Send',
                    icon: Send,
                    color: '#2563EB',
                    bg: '#EFF6FF',
                    item: 'Child OT Session #10',
                    amount: '₪380',
                    note: 'Receipt + referral matched · 1-click approve',
                  },
                  {
                    stage: 'Approved · Not Paid Yet!',
                    icon: Clock,
                    color: '#D97706',
                    bg: '#FFFBEB',
                    item: 'Pediatric Orthopedist',
                    amount: '₪700',
                    note: 'Approved 11 days ago · No bank deposit yet',
                  },
                  {
                    stage: 'Paid & Archived',
                    icon: Wallet,
                    color: '#059669',
                    bg: '#ECFDF5',
                    item: 'Speech Therapy #4',
                    amount: '₪280 Back',
                    note: 'Deposited Oct 14 · Saved in family history',
                  },
                ].map((col, idx) => {
                  const Icon = col.icon;
                  return (
                    <motion.div
                      key={col.stage}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      style={{
                        background: '#FFFFFF',
                        border: `2px solid ${col.color}38`,
                        borderTop: `6px solid ${col.color}`,
                        borderRadius: 18,
                        padding: 20,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: 196,
                      }}
                    >
                      <div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 800, color: col.color, background: col.bg, padding: '5px 11px', borderRadius: 99, marginBottom: 14 }}>
                          <Icon size={15} />
                          {col.stage}
                        </div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>{col.item}</div>
                        <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-secondary)', marginTop: 6 }}>
                          {col.note}
                        </div>
                      </div>

                      <div className="mono" style={{ fontSize: 24, fontWeight: 800, color: col.color, marginTop: 14 }}>
                        {col.amount}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* MODE 3: DOUBLE-SPEND AUDIT & PROACTIVE ALERTS */}
          {active === 'audit' && (
            <motion.div
              key="audit"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              style={{ width: '100%', display: 'grid', gridTemplateColumns: '0.82fr 1.25fr', gap: 36, alignItems: 'center' }}
            >
              <div style={{ textAlign: 'center' }}>
                {/* Animated Radar Visual */}
                <div style={{ position: 'relative', width: 156, height: 156, margin: '0 auto 20px auto' }}>
                  <svg viewBox="0 0 160 160" width="156" height="156">
                    <circle cx="80" cy="80" r="72" fill="#FFF7ED" stroke="rgba(234,88,12,0.22)" strokeWidth="2" />
                    <circle cx="80" cy="80" r="46" fill="none" stroke="rgba(234,88,12,0.25)" strokeWidth="1.5" strokeDasharray="4 5" />
                    <circle cx="80" cy="80" r="20" fill="rgba(234,88,12,0.16)" />
                    <g style={{ transformOrigin: '80px 80px', animation: 'radarSpin 3.6s linear infinite' }}>
                      <path d="M80 80 L80 8 A72 72 0 0 1 138 38 Z" fill="rgba(234,88,12,0.25)" />
                      <line x1="80" y1="80" x2="80" y2="8" stroke="#EA580C" strokeWidth="2.5" />
                    </g>
                    <circle cx="114" cy="48" r="6" fill="#EA580C" />
                    <circle cx="48" cy="108" r="5" fill="#D97706" />
                  </svg>
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.12 }}>
                  Always-on <span style={{ color: '#EA580C' }}>Radar.</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink-muted)', marginTop: 6 }}>
                  Spots waste &middot; Never auto-cancels
                </div>
              </div>

              {/* 3 Big Visual Alert Tiles */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  {
                    badge: '-₪145 / mo',
                    title: 'Duplicate Outpatient Rider',
                    sub: 'Personal Plan overlaps Dad’s Work Group',
                    color: '#EA580C',
                    bg: '#FFF7ED',
                  },
                  {
                    badge: '28 Days Left',
                    title: '₪1,600 Expiring Benefit',
                    sub: 'Annual allowance resets Dec 31',
                    color: '#D97706',
                    bg: '#FFFBEB',
                  },
                  {
                    badge: 'Renewal Alert',
                    title: 'Waiting Period Cleared',
                    sub: 'Kid 3 now eligible · Review options',
                    color: '#2563EB',
                    bg: '#EFF6FF',
                  },
                ].map((a) => (
                  <div
                    key={a.title}
                    style={{
                      background: a.bg,
                      border: `2px solid ${a.color}38`,
                      borderLeft: `6px solid ${a.color}`,
                      borderRadius: 16,
                      padding: '16px 20px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 14,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <Bell size={22} color={a.color} style={{ flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--ink)' }}>{a.title}</div>
                        <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-secondary)', marginTop: 2 }}>{a.sub}</div>
                      </div>
                    </div>
                    <span className="mono" style={{ fontSize: 15, fontWeight: 800, color: a.color, whiteSpace: 'nowrap' }}>
                      {a.badge}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* MODE 4: LIFE-EVENT CALENDAR OPTIMIZER (Pure clear English — Maccabi Gold, Work Group, Personal) */}
          {active === 'calendar' && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              style={{ width: '100%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <span className="agent-pill" style={{ marginBottom: 10 }}>
                    P1 · Pregnancy &amp; Surgery Calendar
                  </span>
                  <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.025em' }}>
                    90% of tests are predictable. <span style={{ color: '#2563EB' }}>Route each one upfront.</span>
                  </div>
                </div>
                <div
                  style={{
                    background: '#ECFDF5',
                    border: '2px solid #34D399',
                    borderRadius: 16,
                    padding: '12px 22px',
                    textAlign: 'center',
                  }}
                >
                  <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: '#059669' }}>MAX COVERAGE</div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: '#047857' }}>₪6,400</div>
                </div>
              </div>

              {/* 4-Step Visual Horizontal Calendar Track */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                {[
                  { date: 'FEB 10', wk: 'Week 12', test: 'NIPT + Genetics', route: 'Maccabi Gold', color: '#0EA5E9', bg: '#F0F9FF' },
                  { date: 'MAR 04', wk: 'Week 15', test: 'Early Anatomy Scan', route: 'Dad’s Work Group', color: '#4F46E5', bg: '#EEF2FF' },
                  { date: 'APR 22', wk: 'Week 22', test: 'Late Scan + OB/GYN', route: 'Personal Private', color: '#2563EB', bg: '#EFF6FF' },
                  { date: 'AUG 20', wk: 'Postpartum', test: 'Recovery + Lactation', route: 'Maccabi Gold Balance', color: '#059669', bg: '#ECFDF5' },
                ].map((step, i) => (
                  <motion.div
                    key={step.date}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      background: '#FFFFFF',
                      border: `2px solid ${step.color}38`,
                      borderTop: `6px solid ${step.color}`,
                      borderRadius: 18,
                      padding: 18,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: 186,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <span className="mono" style={{ fontSize: 15, fontWeight: 800, color: step.color }}>
                          {step.date}
                        </span>
                        <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                          {step.wk}
                        </span>
                      </div>
                      <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.2 }}>
                        {step.test}
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 16,
                        padding: '9px 12px',
                        borderRadius: 10,
                        background: step.bg,
                        color: step.color,
                        fontSize: 14,
                        fontWeight: 800,
                        textAlign: 'center',
                      }}
                    >
                      → {step.route}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
