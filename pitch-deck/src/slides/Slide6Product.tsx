import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Send, Check, AlertTriangle, ShieldCheck, Paperclip, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Avatar } from './avatars';

/*
 * Slide 6 — the working prototype, shown as a real product screen.
 *  Main window: Uri's case — Noa asks who pays → ordered answer with citations → ready claim packet she approves.
 *  Side card:   a separate day — Noa's own lower-back question → personal exclusion caught before she pays.
 */

const BrandDot: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      background: '#2563EB',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <ShieldCheck size={size * 0.56} />
  </div>
);

const UserBubble: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', gap: 8 }}>
    <div
      style={{
        background: '#2563EB',
        color: '#fff',
        padding: '11px 16px',
        borderRadius: '18px 18px 4px 18px',
        fontSize: 16.5,
        fontWeight: 700,
        lineHeight: 1.35,
      }}
    >
      {children}
    </div>
    <Avatar who="noa" mood="neutral" size={32} shadow={false} ring="#FBCFE8" />
  </div>
);

const Cite: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    className="mono"
    style={{ fontSize: 11.5, fontWeight: 700, color: '#1D4ED8', background: '#EFF6FF', border: '1px solid #BFDBFE', padding: '2px 7px', borderRadius: 6 }}
  >
    {children}
  </span>
);

const StepRow: React.FC<{ n: number; title: string; sub: string }> = ({ n, title, sub }) => (
  <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
    <span
      style={{
        width: 24,
        height: 24,
        borderRadius: 99,
        background: '#059669',
        color: '#fff',
        fontSize: 13,
        fontWeight: 800,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: 1,
      }}
    >
      {n}
    </span>
    <div>
      <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink-secondary)', marginTop: 2 }}>{sub}</div>
    </div>
  </div>
);

const CheckRow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 14.5, fontWeight: 600, color: 'var(--ink)' }}>
    <span
      style={{
        width: 20,
        height: 20,
        borderRadius: 99,
        background: '#ECFDF5',
        border: '1.5px solid #6EE7B7',
        color: '#059669',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Check size={12} strokeWidth={3.2} />
    </span>
    {children}
  </div>
);

/* ---------- Main window: Uri's case ---------- */
const AppWindow: React.FC<{ step: number }> = ({ step }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
    style={{
      background: '#FFFFFF',
      border: '1px solid var(--border-strong)',
      borderRadius: 18,
      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
    }}
  >
    {/* Window bar */}
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 16px',
        background: '#F8FAFC',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        {['#F87171', '#FBBF24', '#34D399'].map((c) => (
          <span key={c} style={{ width: 10, height: 10, borderRadius: 99, background: c }} />
        ))}
      </div>
      <BrandDot size={22} />
      <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink)' }}>CoverOS</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)' }}>· Uri’s specialist visit</span>
      <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: '#B45309' }}>
        <Avatar who="uri" mood="happy" size={24} shadow={false} ring="#FDE68A" />
        Uri, 5
      </span>
    </div>

    {/* Body: chat | claim packet */}
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.08fr) minmax(0, 1fr)', flex: 1 }}>
      {/* Chat */}
      <div style={{ padding: '18px 18px', display: 'flex', flexDirection: 'column', gap: 14, borderRight: '1px solid var(--border)' }}>
        <div className="mono" style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.07em', color: '#2563EB' }}>1 · ASK BEFORE YOU PAY</div>
        <UserBubble>“Who pays for Uri’s specialist?”</UserBubble>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <BrandDot size={30} />
          <div
            style={{
              flex: 1,
              background: '#F8FAFC',
              border: '1px solid var(--border)',
              borderRadius: '4px 16px 16px 16px',
              padding: '13px 15px',
              display: 'flex',
              flexDirection: 'column',
              gap: 11,
            }}
          >
            <div style={{ fontSize: 15.5, fontWeight: 700, color: '#047857' }}>Uri is covered. Do it in this order:</div>
            <StepRow n={1} title="Maccabi Sheli first" sub="≈ ₪500 back + their decision letter" />
            <StepRow n={2} title="Then Migdal tops up" sub="≈ ₪1,000 more" />
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Cite>Migdal §2.3</Cite>
              <Cite>Migdal §3.1.1</Cite>
            </div>
          </div>
        </div>
      </div>

      {/* Claim as a conversation: ask → upload → check → submit → ✓ */}
      <motion.div animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }} transition={{ duration: 0.35 }} style={{ padding: '18px 18px', display: 'flex', flexDirection: 'column', gap: 11, background: '#FCFDFE' }}>
        <div className="mono" style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.07em', color: '#2563EB' }}>2 · CLAIM IN A MINUTE</div>
        <UserBubble>“I want a refund for Uri’s visit”</UserBubble>

        {/* Uploaded receipt */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: 40 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              padding: '8px 12px',
              borderRadius: 12,
              background: '#EFF6FF',
              border: '1px solid #BFDBFE',
              fontSize: 14,
              fontWeight: 700,
              color: '#1D4ED8',
            }}
          >
            <Paperclip size={15} /> receipt.jpg · ₪1,800
          </div>
        </div>

        {/* CoverOS checks and calculates */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <BrandDot size={30} />
          <div
            style={{
              flex: 1,
              background: '#F8FAFC',
              border: '1px solid var(--border)',
              borderRadius: '4px 16px 16px 16px',
              padding: '11px 13px',
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
            }}
          >
            <CheckRow>Maccabi letter attached</CheckRow>
            <CheckRow>Waiting period passed</CheckRow>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, marginTop: 2 }}>
              <span>
                <span style={{ display: 'block', fontSize: 14.5, fontWeight: 800, color: '#047857' }}>Est. Migdal refund</span>
                <span style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#047857' }}>calculated in code</span>
              </span>
              <span className="static-num" style={{ fontSize: 26, fontWeight: 800, color: '#047857' }}>₪1,000</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#065F46', borderTop: '1px solid #D1FAE5', paddingTop: 6 }}>
              ₪500 Maccabi + ₪1,000 Migdal = <strong>₪1,500 back</strong> of ₪1,800
            </div>
          </div>
        </div>

        {/* Submit → done */}
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '10px 8px',
              borderRadius: 11,
              background: '#2563EB',
              color: '#fff',
              fontSize: 14,
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            <Send size={14} /> Noa approves
          </div>
          <ArrowRight size={16} color="#64748B" style={{ flexShrink: 0 }} />
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '10px 8px',
              borderRadius: 11,
              background: '#ECFDF5',
              border: '1.5px solid #6EE7B7',
              color: '#047857',
              fontSize: 14,
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCircle2 size={16} /> Submitted
          </div>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

/* ---------- Side card: a separate day, Noa's own back ---------- */
const BackCase: React.FC<{ step: number }> = ({ step }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 16 }}
    transition={{ duration: 0.35 }}
    style={{
      background: '#FFFFFF',
      border: '1px solid var(--border-strong)',
      borderRadius: 18,
      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
      padding: '18px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      minWidth: 0,
    }}
  >
    <div className="mono" style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.07em', color: '#C2410C' }}>ANOTHER DAY · NOA’S BACK</div>
    <UserBubble>“Is a specialist for my lower back covered?”</UserBubble>
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <BrandDot size={30} />
      <div
        style={{
          flex: 1,
          background: '#FFF7ED',
          border: '1.5px solid #FDBA74',
          borderRadius: '4px 16px 16px 16px',
          padding: '13px 15px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 16, fontWeight: 800, color: '#C2410C' }}>
          <AlertTriangle size={17} /> Not on Migdal
        </div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: '#9A3412', marginTop: 6, lineHeight: 1.45 }}>
          Your Migdal policy has a personal exclusion for the lower back.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 16, fontWeight: 800, color: '#047857', marginTop: 12 }}>
          <CheckCircle2 size={17} /> Covered by Phoenix
        </div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: '#065F46', marginTop: 6, lineHeight: 1.45 }}>
          Your work plan has no personal exclusions.
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 9 }}>
          <Cite>Noa’s Migdal exclusion</Cite>
          <Cite>Phoenix group plan</Cite>
        </div>
      </div>
    </div>
    <div
      style={{
        marginTop: 'auto',
        padding: '12px 14px',
        borderRadius: 12,
        background: '#F8FAFC',
        border: '1px solid var(--border)',
        fontSize: 15,
        fontWeight: 700,
        color: 'var(--ink)',
        lineHeight: 1.4,
      }}
    >
      Found the plan that pays, <span style={{ color: '#047857' }}>before</span> she paid out of pocket.
    </div>
  </motion.div>
);

export const Slide6Product: React.FC<{ step?: number }> = ({ step = 99 }) => (
  <div>
    <motion.div className="kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 13 }}>
      <Layers size={14} />
      06 · Product in Action &middot; Working Prototype Built
    </motion.div>
    <motion.h1
      className="slide-h1"
      style={{ fontSize: 'clamp(32px, 3.6vw, 50px)', marginBottom: 6 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      How Noa uses it today
    </motion.h1>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.08 }}
      style={{ fontSize: 17, fontWeight: 500, color: 'var(--ink-secondary)', marginBottom: 18 }}
    >
      Two real cases from our working prototype.
    </motion.div>

    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2.05fr) minmax(0, 1fr)', gap: 18, alignItems: 'stretch' }}>
      <AppWindow step={step} />
      <BackCase step={step} />
    </div>
  </div>
);
