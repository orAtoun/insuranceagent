import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { SLIDES_META, SlideMeta } from './slides/speakerNotes';

interface PresenterViewProps {
  index: number;
  step: number;
  synced: boolean;
  onNext: () => void;
  onPrev: () => void;
  onGoTo: (idx: number) => void;
  onSetStep: (step: number) => void;
  onOpenSlides: () => void;
  renderSlide: (slideIndex: number, slideStep: number) => React.ReactNode;
}

/** Render **bold** and *italic* markers safely as React nodes. */
function renderFormatted(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} style={{ color: '#7DD3FC', fontWeight: 800 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} style={{ color: '#FDE68A', fontStyle: 'normal', fontWeight: 700 }}>
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const LiveSlidePreview: React.FC<{
  slideMeta: SlideMeta;
  slideIndex: number;
  slideStep: number;
  renderSlide: (slideIndex: number, slideStep: number) => React.ReactNode;
}> = ({ slideMeta, slideIndex, slideStep, renderSlide }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 9',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid rgba(148,163,184,0.28)',
        background: slideMeta.theme === 'dark' ? '#070D1A' : '#F7F9FC',
        boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <div
        className={`deck-shell ${slideMeta.theme === 'dark' ? 'is-dark' : 'is-light'}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <div className="ambient-backdrop">
          <div className="ambient-grid" />
          <div className="bloom bloom-1" />
          <div className="bloom bloom-2" />
        </div>
        <main className="stage-viewport" style={{ padding: '24px 44px 18px 44px' }}>
          <div className="slide-frame">
            <MotionConfig reducedMotion="always">{renderSlide(slideIndex, slideStep)}</MotionConfig>
          </div>
        </main>
      </div>
    </div>
  );
};

export const PresenterView: React.FC<PresenterViewProps> = ({
  index,
  step,
  synced,
  onNext,
  onPrev,
  onGoTo,
  onSetStep,
  onOpenSlides,
  renderSlide,
}) => {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [fontSize, setFontSize] = useState(21);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const current = SLIDES_META[index];
  const nextMeta = SLIDES_META[index + 1];
  const totalSteps = current.steps ?? 1;
  const hasMoreSteps = step < totalSteps - 1;
  const isLastOverall = index === SLIDES_META.length - 1 && !hasMoreSteps;
  const isFirstOverall = index === 0 && step === 0;

  const timerColor = elapsed >= 300 ? '#F87171' : elapsed >= 270 ? '#FBBF24' : '#34D399';

  return (
    <div className="presenter-shell">
      {/* Top Bar */}
      <header className="presenter-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 15, color: '#F8FAFC' }}>
            <span
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                background: 'linear-gradient(135deg, #2563EB, #0EA5E9)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={15} color="#fff" />
            </span>
            CoverOS Presenter
          </div>

          <span className="presenter-pill">
            Slide {index + 1} / {SLIDES_META.length} &middot; {current.label}
          </span>

          {totalSteps > 1 && (
            <span className="presenter-pill" style={{ background: 'rgba(37,99,235,0.24)', borderColor: 'rgba(96,165,250,0.5)', color: '#93C5FD' }}>
              Step {step + 1} / {totalSteps}
            </span>
          )}

          <span className="presenter-pill" style={{ color: '#CBD5E1' }}>
            Target {current.timing}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {/* Sync Status */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 700,
              background: synced ? 'rgba(16,185,129,0.16)' : 'rgba(148,163,184,0.14)',
              border: `1px solid ${synced ? 'rgba(52,211,153,0.45)' : 'rgba(148,163,184,0.28)'}`,
              color: synced ? '#6EE7B7' : '#CBD5E1',
            }}
            title={
              synced
                ? 'Connected live to your clean slides window in this browser'
                : 'Open the clean slides in another window of this browser for live two-way sync'
            }
          >
            {synced ? <Wifi size={13} /> : <WifiOff size={13} />}
            {synced ? 'Live Sync ON' : 'Standalone'}
          </div>

          <button className="presenter-btn" onClick={onOpenSlides} title="Open clean slides without notes in a separate window">
            <ExternalLink size={13} />
            Open Slides
          </button>

          {/* Timer */}
          <div className="presenter-timer">
            <Clock size={14} color={timerColor} />
            <span className="mono" style={{ fontSize: 15, fontWeight: 800, color: timerColor, minWidth: 50 }}>
              {formatTime(elapsed)}
            </span>
            <span className="mono" style={{ fontSize: 11.5, color: '#64748B' }}>/ 05:00</span>
            <button
              className="presenter-icon-mini"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? 'Pause timer' : 'Start timer'}
              title={running ? 'Pause timer' : 'Start timer'}
            >
              {running ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button
              className="presenter-icon-mini"
              onClick={() => {
                setRunning(false);
                setElapsed(0);
              }}
              aria-label="Reset timer"
              title="Reset timer"
            >
              <RotateCcw size={13} />
            </button>
          </div>

          {/* Font size */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <button
              className="presenter-icon-mini"
              onClick={() => setFontSize((s) => Math.max(16, s - 2))}
              aria-label="Decrease script font size"
              title="Smaller text"
            >
              <Minus size={13} />
            </button>
            <span className="mono" style={{ fontSize: 11.5, color: '#94A3B8', minWidth: 26, textAlign: 'center' }}>
              A
            </span>
            <button
              className="presenter-icon-mini"
              onClick={() => setFontSize((s) => Math.min(32, s + 2))}
              aria-label="Increase script font size"
              title="Larger text"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="presenter-grid">
        {/* Left: Speaker Script */}
        <section className="presenter-script-pane">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', color: '#38BDF8', textTransform: 'uppercase' }}>
              Speaker Script &middot; {current.shortTitle}
            </div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>
              Use <strong style={{ color: '#E2E8F0' }}>→ / Space</strong> or <strong style={{ color: '#E2E8F0' }}>←</strong> to control slides
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {current.beats.map((beat, i) => {
              const isMulti = totalSteps > 1 && beat.step !== undefined;
              const isActiveStep = isMulti && beat.step === step;
              const isPastStep = isMulti && (beat.step as number) < step;
              const isClickCue = beat.cue?.startsWith('CLICK');

              return (
                <div
                  key={i}
                  onClick={() => {
                    if (isMulti && beat.step !== undefined) onSetStep(beat.step);
                  }}
                  style={{
                    padding: '16px 20px',
                    borderRadius: 14,
                    cursor: isMulti ? 'pointer' : 'default',
                    background: isActiveStep
                      ? 'rgba(37, 99, 235, 0.22)'
                      : isPastStep
                      ? 'rgba(15, 23, 42, 0.45)'
                      : 'rgba(15, 23, 42, 0.82)',
                    border: isActiveStep
                      ? '1.5px solid #38BDF8'
                      : '1px solid rgba(148, 163, 184, 0.18)',
                    opacity: isPastStep ? 0.55 : 1,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {beat.cue && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      <span
                        className="mono"
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: isClickCue ? 'rgba(245, 158, 11, 0.22)' : 'rgba(56, 189, 248, 0.14)',
                          color: isClickCue ? '#FCD34D' : '#7DD3FC',
                          border: isClickCue ? '1px solid rgba(251, 191, 36, 0.4)' : '1px solid rgba(56, 189, 248, 0.28)',
                        }}
                      >
                        {beat.cue}
                      </span>
                      {isActiveStep && (
                        <span
                          className="mono"
                          style={{
                            fontSize: 10.5,
                            fontWeight: 800,
                            padding: '2px 7px',
                            borderRadius: 99,
                            background: '#2563EB',
                            color: '#fff',
                          }}
                        >
                          ON SCREEN NOW
                        </span>
                      )}
                    </div>
                  )}
                  <p
                    style={{
                      fontSize,
                      lineHeight: 1.58,
                      color: '#F8FAFC',
                      fontWeight: 500,
                    }}
                  >
                    {renderFormatted(beat.text)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Live Slide Preview + Up Next */}
        <aside className="presenter-side-pane">
          <div>
            <div className="mono" style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.08em', color: '#94A3B8', textTransform: 'uppercase', marginBottom: 8 }}>
              Live on Audience Screen
            </div>
            <LiveSlidePreview slideMeta={current} slideIndex={index} slideStep={step} renderSlide={renderSlide} />
          </div>

          <div
            style={{
              padding: '15px 17px',
              borderRadius: 14,
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {nextMeta ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: 11.5, fontWeight: 800, color: '#38BDF8', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                    Up Next &middot; {nextMeta.label}
                  </span>
                  <span className="mono" style={{ fontSize: 11, color: '#94A3B8' }}>{nextMeta.timing}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.5, color: '#CBD5E1' }}>
                  {renderFormatted(nextMeta.beats[0]?.text ?? nextMeta.speakerNote)}
                </p>
              </>
            ) : (
              <>
                <div className="mono" style={{ fontSize: 11.5, fontWeight: 800, color: '#34D399', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                  Final Slide &middot; Q&amp;A Back-Pocket Facts
                </div>
                <ul style={{ paddingLeft: 18, fontSize: 13.5, lineHeight: 1.55, color: '#CBD5E1', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <li><strong style={{ color: '#F8FAFC' }}>70% unclaimed:</strong> Competition Authority (2021) — critical-illness lump sum is legally owed by ALL insurers.</li>
                  <li><strong style={{ color: '#F8FAFC' }}>Licensing:</strong> Today we explain policies &amp; prep claims (no advice). Policy matching launches with licensing in place.</li>
                  <li><strong style={{ color: '#F8FAFC' }}>Revenue:</strong> Family subscription or employer benefit — zero insurer commissions.</li>
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Bottom Controls */}
      <footer className="presenter-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {SLIDES_META.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => onGoTo(idx)}
              className={`presenter-jump-btn ${idx === index ? 'active' : ''}`}
            >
              <span className="mono" style={{ opacity: 0.7 }}>{idx + 1}</span> {s.shortTitle}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            className="presenter-nav-btn"
            onClick={onPrev}
            disabled={isFirstOverall}
            style={{ opacity: isFirstOverall ? 0.38 : 1 }}
          >
            <ArrowLeft size={17} />
            Prev
          </button>
          <button
            className="presenter-nav-btn primary"
            onClick={onNext}
            disabled={isLastOverall}
            style={{ opacity: isLastOverall ? 0.38 : 1 }}
          >
            {hasMoreSteps ? `Next Click (${step + 2}/${totalSteps})` : 'Next Slide'}
            <ArrowRight size={17} />
          </button>
        </div>
      </footer>
    </div>
  );
};
