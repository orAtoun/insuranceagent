import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SLIDES_META } from './slides/speakerNotes';
import { PrintContext } from './printContext';
import { PresenterView } from './PresenterView';
import { Slide0Cover } from './slides/Slide0Cover';
import { Slide1Hook } from './slides/Slide1Hook';
import { Slide3Market } from './slides/Slide3Market';
import { Slide4Alternatives } from './slides/Slide4Alternatives';
import { Slide5Solution } from './slides/Slide5Solution';
import { Slide6Product } from './slides/Slide6Product';
import { Slide7Vision } from './slides/Slide7Vision';

const SYNC_CHANNEL = 'coveros-pitch-sync-v1';
const STORAGE_KEY = 'coveros-pitch-state-v1';

type SyncMessage =
  | { type: 'SYNC_STATE'; index: number; step: number; senderId: string; role: 'slides' | 'presenter'; ts: number }
  | { type: 'REQUEST_STATE'; senderId: string; role: 'slides' | 'presenter'; ts: number }
  | { type: 'PING'; senderId: string; role: 'slides' | 'presenter'; ts: number }
  | { type: 'PONG'; index: number; step: number; senderId: string; role: 'slides' | 'presenter'; ts: number };

function detectPresenterMode(): boolean {
  const params = new URLSearchParams(window.location.search);
  if (params.get('presenter') === '1' || params.has('notes')) return true;
  return /presenter/i.test(window.location.pathname);
}

function readStoredState(): { index: number; step: number } | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.index === 'number' &&
      parsed.index >= 0 &&
      parsed.index < SLIDES_META.length &&
      typeof parsed?.step === 'number' &&
      parsed.step >= 0
    ) {
      return { index: parsed.index, step: parsed.step };
    }
  } catch {
    // Ignore storage errors (e.g. private browsing / file:// restrictions)
  }
  return null;
}

export default function App() {
  const isPresenter = detectPresenterMode();
  const role: 'slides' | 'presenter' = isPresenter ? 'presenter' : 'slides';
  const senderIdRef = useRef<string>(`${role}-${Math.random().toString(36).slice(2, 10)}`);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const lastPeerSeenRef = useRef<number>(0);

  const [index, setIndex] = useState(() => {
    const fromHash = parseInt(window.location.hash.replace('#', ''), 10);
    if (Number.isInteger(fromHash) && fromHash >= 0 && fromHash < SLIDES_META.length) return fromHash;
    if (isPresenter) {
      const stored = readStoredState();
      if (stored) return stored.index;
    }
    return 0;
  });
  const [direction, setDirection] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [step, setStep] = useState(() => {
    if (isPresenter) {
      const stored = readStoredState();
      if (stored) return stored.step;
    }
    return 0;
  });
  const [synced, setSynced] = useState(false);

  const stateRef = useRef({ index, step });
  stateRef.current = { index, step };

  const total = SLIDES_META.length;
  const current = SLIDES_META[index];
  const stepsOf = (i: number) => SLIDES_META[i]?.steps ?? 1;

  const broadcastState = useCallback(
    (nextIndex: number, nextStep: number) => {
      const payload: SyncMessage = {
        type: 'SYNC_STATE',
        index: nextIndex,
        step: nextStep,
        senderId: senderIdRef.current,
        role,
        ts: Date.now(),
      };
      try {
        channelRef.current?.postMessage(payload);
      } catch {
        // Ignore channel errors
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors
      }
    },
    [role]
  );

  const applyRemoteState = useCallback((nextIndex: number, nextStep: number) => {
    if (nextIndex < 0 || nextIndex >= SLIDES_META.length) return;
    const clampedStep = Math.max(0, Math.min(nextStep, (SLIDES_META[nextIndex]?.steps ?? 1) - 1));
    setIndex((prevIdx) => {
      if (prevIdx !== nextIndex) setDirection(nextIndex > prevIdx ? 1 : -1);
      return nextIndex;
    });
    setStep(clampedStep);
  }, []);

  // Two-way live sync between Clean Slides window and Presenter Notes window
  useEffect(() => {
    let bc: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        bc = new BroadcastChannel(SYNC_CHANNEL);
        channelRef.current = bc;
      }
    } catch {
      bc = null;
    }

    const handleMessage = (msg: SyncMessage) => {
      if (!msg || msg.senderId === senderIdRef.current) return;

      if (msg.role !== role) {
        lastPeerSeenRef.current = Date.now();
        setSynced(true);
      }

      if (msg.type === 'SYNC_STATE') {
        applyRemoteState(msg.index, msg.step);
      } else if (msg.type === 'REQUEST_STATE') {
        if (role === 'slides') {
          const { index: curIdx, step: curStep } = stateRef.current;
          bc?.postMessage({
            type: 'SYNC_STATE',
            index: curIdx,
            step: curStep,
            senderId: senderIdRef.current,
            role,
            ts: Date.now(),
          } satisfies SyncMessage);
        }
      } else if (msg.type === 'PING') {
        if (role === 'slides') {
          const { index: curIdx, step: curStep } = stateRef.current;
          bc?.postMessage({
            type: 'PONG',
            index: curIdx,
            step: curStep,
            senderId: senderIdRef.current,
            role,
            ts: Date.now(),
          } satisfies SyncMessage);
        }
      } else if (msg.type === 'PONG') {
        // Peer slides tab is alive; nothing else required unless out of sync
        lastPeerSeenRef.current = Date.now();
        setSynced(true);
      }
    };

    if (bc) {
      bc.onmessage = (ev: MessageEvent<SyncMessage>) => handleMessage(ev.data);
      if (isPresenter) {
        bc.postMessage({ type: 'REQUEST_STATE', senderId: senderIdRef.current, role, ts: Date.now() } satisfies SyncMessage);
      } else {
        const { index: curIdx, step: curStep } = stateRef.current;
        bc.postMessage({
          type: 'SYNC_STATE',
          index: curIdx,
          step: curStep,
          senderId: senderIdRef.current,
          role,
          ts: Date.now(),
        } satisfies SyncMessage);
      }
    }

    const onStorage = (ev: StorageEvent) => {
      if (ev.key !== STORAGE_KEY || !ev.newValue) return;
      try {
        const parsed = JSON.parse(ev.newValue) as SyncMessage;
        handleMessage(parsed);
      } catch {
        // Ignore malformed storage data
      }
    };
    window.addEventListener('storage', onStorage);

    let pingTimer: number | undefined;
    if (isPresenter && bc) {
      pingTimer = window.setInterval(() => {
        try {
          bc?.postMessage({ type: 'PING', senderId: senderIdRef.current, role, ts: Date.now() } satisfies SyncMessage);
        } catch {
          // Ignore
        }
        if (lastPeerSeenRef.current > 0 && Date.now() - lastPeerSeenRef.current > 6000) {
          setSynced(false);
        }
      }, 2500);
    }

    return () => {
      window.removeEventListener('storage', onStorage);
      if (pingTimer) window.clearInterval(pingTimer);
      bc?.close();
      channelRef.current = null;
    };
  }, [applyRemoteState, isPresenter, role]);

  const goTo = useCallback(
    (nextIdx: number, atEnd = false) => {
      if (nextIdx < 0 || nextIdx >= total || nextIdx === index) return;
      const nextStep = atEnd ? stepsOf(nextIdx) - 1 : 0;
      setDirection(nextIdx > index ? 1 : -1);
      setIndex(nextIdx);
      setStep(nextStep);
      broadcastState(nextIdx, nextStep);
    },
    [broadcastState, index, total]
  );

  const setStepAndBroadcast = useCallback(
    (nextStep: number) => {
      const clamped = Math.max(0, Math.min(nextStep, stepsOf(index) - 1));
      setStep(clamped);
      broadcastState(index, clamped);
    },
    [broadcastState, index]
  );

  const next = useCallback(() => {
    if (step < stepsOf(index) - 1) setStepAndBroadcast(step + 1);
    else goTo(index + 1);
  }, [goTo, index, setStepAndBroadcast, step]);

  const prev = useCallback(() => {
    if (step > 0) setStepAndBroadcast(step - 1);
    else goTo(index - 1, true);
  }, [goTo, index, setStepAndBroadcast, step]);

  useEffect(() => {
    if (!isPresenter) {
      window.history.replaceState(null, '', `#${index}`);
    }
  }, [index, isPresenter]);

  useEffect(() => {
    document.title = isPresenter ? 'CoverOS · Presenter Notes' : 'CoverOS · Elevator Pitch';
  }, [isPresenter]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const openPresenterWindow = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('presenter', '1');
    url.hash = '';
    window.open(url.toString(), 'coveros-presenter', 'width=1180,height=780');
  }, []);

  const openSlidesWindow = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('presenter');
    url.searchParams.delete('notes');
    if (/CoverOS_Presenter_Notes\.html$/i.test(url.pathname)) {
      url.pathname = url.pathname.replace(/CoverOS_Presenter_Notes\.html$/i, 'CoverOS_Elevator_Pitch.html');
    } else if (/presenter\.html$/i.test(url.pathname)) {
      url.pathname = url.pathname.replace(/presenter\.html$/i, '');
    }
    url.hash = `#${index}`;
    window.open(url.toString(), 'coveros-slides');
  }, [index]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (!isPresenter && e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      } else if (!isPresenter && e.key.toLowerCase() === 'p') {
        openPresenterWindow();
      } else if (!isPresenter && e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPresenter, next, openPresenterWindow, prev, toggleFullscreen]);

  const renderSlide = (slideIndex: number, slideStep = 99) => {
    switch (slideIndex) {
      case 0:
        return <Slide0Cover onNext={next} />;
      case 1:
        return <Slide1Hook step={slideStep} onStep={setStepAndBroadcast} />;
      case 2:
        return <Slide3Market />;
      case 3:
        return <Slide4Alternatives />;
      case 4:
        return <Slide5Solution />;
      case 5:
        return <Slide6Product step={slideStep} />;
      case 6:
        return <Slide7Vision />;
      default:
        return null;
    }
  };

  if (isPresenter) {
    return (
      <PresenterView
        index={index}
        step={step}
        synced={synced}
        onNext={next}
        onPrev={prev}
        onGoTo={(idx) => goTo(idx)}
        onSetStep={setStepAndBroadcast}
        onOpenSlides={openSlidesWindow}
        renderSlide={renderSlide}
      />
    );
  }

  return (
    <>
      <div className={`deck-shell ${current.theme === 'dark' ? 'is-dark' : 'is-light'}`}>
        <div className="ambient-backdrop">
          <div className="ambient-grid" />
          <div className="bloom bloom-1" />
          <div className="bloom bloom-2" />
        </div>

        <main className="stage-viewport" style={{ paddingTop: 28, paddingBottom: 14 }}>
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
              {renderSlide(index, step)}
            </motion.div>
          </AnimatePresence>
        </main>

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

        <footer className="deck-footer" style={{ justifyContent: 'center', height: 42 }}>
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
        </footer>
      </div>

      <PrintContext.Provider value={true}>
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
      </PrintContext.Provider>
    </>
  );
}
