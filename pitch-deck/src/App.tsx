import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  StickyNote,
  Printer,
  Sparkles,
} from 'lucide-react';
import { SLIDES_META } from './slides/speakerNotes';
import { Slide0Cover } from './slides/Slide0Cover';
import { Slide1Hook } from './slides/Slide1Hook';
import { Slide2Tangle } from './slides/Slide2Tangle';
import { Slide3Market } from './slides/Slide3Market';
import { Slide4Alternatives } from './slides/Slide4Alternatives';
import { Slide5Solution } from './slides/Slide5Solution';
import { Slide6Product } from './slides/Slide6Product';
import { Slide7Vision } from './slides/Slide7Vision';

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = SLIDES_META.length;
  const current = SLIDES_META[index];

  const goTo = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= total || nextIdx === index) return;
      setDirection(nextIdx > index ? 1 : -1);
      setIndex(nextIdx);
    },
    [index, total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev, toggleFullscreen]);

  const renderSlide = (slideIndex: number) => {
    switch (slideIndex) {
      case 0:
        return <Slide0Cover onNext={next} />;
      case 1:
        return <Slide1Hook onNext={next} />;
      case 2:
        return <Slide2Tangle />;
      case 3:
        return <Slide3Market />;
      case 4:
        return <Slide4Alternatives />;
      case 5:
        return <Slide5Solution />;
      case 6:
        return <Slide6Product />;
      case 7:
        return <Slide7Vision />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className={`deck-shell ${current.theme === 'dark' ? 'is-dark' : 'is-light'}`}>
        {/* Atmospheric Backdrop */}
        <div className="ambient-backdrop">
          <div className="ambient-grid" />
          <div className="bloom bloom-1" />
          <div className="bloom bloom-2" />
        </div>

        {/* Minimal Top Bar */}
        <header className="deck-header">
          <div className="brand-mark">
            <div className="brand-orb">
              <Sparkles size={13} />
            </div>
            <span>CoverOS</span>
          </div>

          <div className="header-right">
            <span className="slide-counter">
              {current.label} &nbsp;|&nbsp; {index + 1} / {total}
            </span>
            <button
              className="icon-btn"
              onClick={() => setShowNotes((v) => !v)}
              title="Toggle Speaker Notes (N)"
            >
              <StickyNote size={13} />
              Notes
            </button>
            <button className="icon-btn" onClick={() => window.print()} title="Print / Save PDF">
              <Printer size={13} />
              PDF
            </button>
            <button className="icon-btn" onClick={toggleFullscreen} title="Fullscreen (F)">
              {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            </button>
          </div>
        </header>

        {/* Active Slide Viewport */}
        <main className="stage-viewport">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              className="slide-frame"
              custom={direction}
              initial={{ opacity: 0, x: direction * 34, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: direction * -34, filter: 'blur(4px)' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderSlide(index)}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Speaker Notes Drawer */}
        <AnimatePresence>
          {showNotes && (
            <motion.div
              className="notes-drawer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
            >
              <div className="notes-drawer-title">Speaker Notes &middot; {current.label}</div>
              <p>{current.speakerNote}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Bottom Progress & Controls */}
        <footer className="deck-footer">
          <div className="progress-dots">
            {SLIDES_META.map((s, idx) => (
              <button
                key={s.id}
                className={`dot-btn ${idx === index ? 'active' : ''}`}
                onClick={() => goTo(idx)}
                aria-label={`Go to ${s.label}`}
                title={s.label}
              />
            ))}
          </div>

          <div className="nav-controls">
            <span className="nav-hint">← / → or Space · N notes · F fullscreen</span>
            <button
              className="icon-btn"
              onClick={prev}
              disabled={index === 0}
              style={{ opacity: index === 0 ? 0.4 : 1 }}
            >
              <ChevronLeft size={15} />
              Prev
            </button>
            <button
              className="icon-btn"
              onClick={next}
              disabled={index === total - 1}
              style={{ opacity: index === total - 1 ? 0.4 : 1 }}
            >
              Next
              <ChevronRight size={15} />
            </button>
          </div>
        </footer>
      </div>

      {/* Print-Only Full Deck Export Container */}
      <MotionConfig reducedMotion="always">
        <div className="print-all-wrapper" aria-hidden="true">
          {SLIDES_META.map((slideMeta, slideIdx) => (
            <section
              key={`print-${slideMeta.id}`}
              className={`print-slide-page ${slideMeta.theme === 'dark' ? 'is-dark' : 'is-light'}`}
            >
              <div className="ambient-backdrop">
                <div className="ambient-grid" />
                <div className="bloom bloom-1" />
                <div className="bloom bloom-2" />
              </div>
              <div className="print-slide-inner">{renderSlide(slideIdx)}</div>
            </section>
          ))}
        </div>
      </MotionConfig>
    </>
  );
}
