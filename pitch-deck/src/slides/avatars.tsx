import React, { useId } from 'react';

/*
 * Bespoke minimalist SVG portraits shared across the deck.
 * One drawing system → founders (Slides 1 & 7) and the Noa / Amit / Uri family (Slides 2–7)
 * read as one cohesive cast. Decorative transparency uses fill-opacity (not `opacity`)
 * so the print stylesheet's `opacity: 1 !important` never flattens it.
 */

export type Mood = 'neutral' | 'happy' | 'stressed' | 'worried';
type HairStyle = 'long' | 'short' | 'side' | 'crop' | 'curly' | 'kid';

interface PersonSpec {
  name: string;
  skin: string;
  hair: string;
  shirt: string;
  bg: string;
  hairStyle: HairStyle;
  glasses?: boolean;
  kid?: boolean;
}

export const PEOPLE = {
  or: { name: 'Or', skin: '#EEC3A0', hair: '#2B2233', shirt: '#2563EB', bg: '#DBEAFE', hairStyle: 'curly', glasses: true },
  yuval: { name: 'Yuval', skin: '#E7B48C', hair: '#4A2F22', shirt: '#0EA5E9', bg: '#E0F2FE', hairStyle: 'side' },
  sergey: { name: 'Sergey', skin: '#F3D2B8', hair: '#B98B4E', shirt: '#4F46E5', bg: '#E0E7FF', hairStyle: 'crop' },
  noa: { name: 'Noa', skin: '#F1C7A6', hair: '#2E2A4F', shirt: '#E2557A', bg: '#FCE7F3', hairStyle: 'long' },
  amit: { name: 'Amit', skin: '#DDA67E', hair: '#2F241E', shirt: '#0D9488', bg: '#CCFBF1', hairStyle: 'short' },
  uri: { name: 'Uri', skin: '#F4CDAE', hair: '#7A4B26', shirt: '#F59E0B', bg: '#FEF3C7', hairStyle: 'kid', kid: true },
} satisfies Record<string, PersonSpec>;

export type PersonId = keyof typeof PEOPLE;

const INK = '#1E293B';

function FrontHair({ style, color }: { style: HairStyle; color: string }) {
  switch (style) {
    case 'long':
      return <path d="M38 56 C36 33 48 25 61 25 C76 25 87 35 83 57 C80 46 72 39 63 37 C58 45 48 51 38 56 Z" fill={color} />;
    case 'short':
      return <path d="M38 52 C37 33 49 26 61 26 C74 26 85 33 82 52 C80 43 72 38 62 38 C52 38 42 42 38 52 Z" fill={color} />;
    case 'side':
      return (
        <g>
          <path d="M38 54 C36 33 50 25 62 25 C76 25 86 34 82 53 C79 42 70 36 56 38 C49 39 42 45 38 54 Z" fill={color} />
          <path d="M55 27 C52 31 50 35 49 39" stroke="#000" strokeOpacity={0.18} strokeWidth={1.6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'crop':
      return <path d="M39 49 C39 32 50 27 60 27 C71 27 81 32 81 49 C76 40 68 36 60 36 C52 36 44 40 39 49 Z" fill={color} />;
    case 'curly':
      return (
        <g fill={color}>
          <path d="M39 51 C39 36 49 29 60 29 C71 29 81 36 81 51 C75 43 67 40 60 40 C53 40 45 43 39 51 Z" />
          <circle cx="41" cy="46" r="6.5" />
          <circle cx="45" cy="37" r="7.5" />
          <circle cx="54" cy="31" r="7.5" />
          <circle cx="65" cy="30.5" r="7.5" />
          <circle cx="74" cy="35.5" r="7.5" />
          <circle cx="79.5" cy="45" r="6.5" />
        </g>
      );
    case 'kid':
      return (
        <g fill={color}>
          <path d="M37 57 C36 38 47 31 60 31 C73 31 84 38 83 57 C80 47 73 42 64 43 C66 39 63 37 60 40 C55 44 45 48 37 57 Z" />
          <path d="M57 33 C55 25 61 21 66 23 C62 25 61 29 62 33 Z" />
        </g>
      );
  }
}

function Face({ mood, kid, glasses }: { mood: Mood; kid?: boolean; glasses?: boolean }) {
  const ey = kid ? 60 : 55;
  const lx = kid ? 51.5 : 52;
  const rx = kid ? 68.5 : 68;
  const my = ey + (kid ? 10 : 11);
  const worried = mood === 'stressed' || mood === 'worried';

  return (
    <g>
      {/* Brows */}
      {worried ? (
        <g stroke={INK} strokeWidth={2.1} strokeLinecap="round">
          <path d={`M${lx - 5} ${ey - 6} L${lx + 3.5} ${ey - 9.5}`} />
          <path d={`M${rx + 5} ${ey - 6} L${rx - 3.5} ${ey - 9.5}`} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={2} strokeLinecap="round" fill="none">
          <path d={`M${lx - 4.5} ${ey - 7} Q${lx} ${ey - 9.5} ${lx + 4} ${ey - 7.6}`} />
          <path d={`M${rx + 4.5} ${ey - 7} Q${rx} ${ey - 9.5} ${rx - 4} ${ey - 7.6}`} />
        </g>
      )}

      {/* Eyes (blink in live mode) */}
      <g className="av-blink">
        <ellipse cx={lx} cy={ey} rx={2.5} ry={kid ? 3.1 : 2.8} fill={INK} />
        <ellipse cx={rx} cy={ey} rx={2.5} ry={kid ? 3.1 : 2.8} fill={INK} />
        <circle cx={lx + 0.9} cy={ey - 1} r={0.8} fill="#fff" />
        <circle cx={rx + 0.9} cy={ey - 1} r={0.8} fill="#fff" />
      </g>

      {glasses && (
        <g stroke={INK} strokeWidth={1.9} fill="#fff" fillOpacity={0.18}>
          <circle cx={lx} cy={ey} r={6.6} />
          <circle cx={rx} cy={ey} r={6.6} />
          <path d={`M${lx + 6.6} ${ey} Q60 ${ey - 2} ${rx - 6.6} ${ey}`} fill="none" />
        </g>
      )}

      {/* Nose */}
      <path d={`M60 ${ey + 3} Q58.4 ${ey + 7} 60.6 ${ey + 7.6}`} stroke="#000" strokeOpacity={0.2} strokeWidth={1.6} fill="none" strokeLinecap="round" />

      {/* Mouth */}
      {mood === 'happy' && (
        <g>
          <path d={`M52.5 ${my - 1} Q60 ${my + 7.5} 67.5 ${my - 1} Z`} fill="#9F1239" fillOpacity={0.9} />
          <path d={`M54.5 ${my} Q60 ${my + 2} 65.5 ${my}`} stroke="#fff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
          <circle cx={lx - 4} cy={my - 3} r={3.6} fill="#F43F5E" fillOpacity={0.2} />
          <circle cx={rx + 4} cy={my - 3} r={3.6} fill="#F43F5E" fillOpacity={0.2} />
        </g>
      )}
      {mood === 'neutral' && (
        <path d={`M54 ${my} Q60 ${my + 4} 66 ${my}`} stroke="#9A3412" strokeWidth={2.3} fill="none" strokeLinecap="round" />
      )}
      {mood === 'worried' && (
        <path d={`M55 ${my + 2} Q60 ${my - 1.5} 65 ${my + 2}`} stroke="#9A3412" strokeWidth={2.3} fill="none" strokeLinecap="round" />
      )}
      {mood === 'stressed' && (
        <path
          d={`M52.5 ${my + 1.5} q1.9 -2.4 3.75 0 t3.75 0 t3.75 0 t3.75 0`}
          stroke="#9A3412"
          strokeWidth={2.2}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

interface AvatarProps {
  who: PersonId;
  mood?: Mood;
  size?: number;
  /** Ring color around the portrait */
  ring?: string;
  ringWidth?: number;
  shadow?: boolean;
  /** Extra stress cue (sweat drop) */
  sweat?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  who,
  mood = 'neutral',
  size = 64,
  ring = '#FFFFFF',
  ringWidth,
  shadow = true,
  sweat,
  style,
  className,
}) => {
  const p: PersonSpec = PEOPLE[who];
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clip = `avclip-${who}-${uid}`;
  const kid = !!p.kid;
  const rw = ringWidth ?? Math.max(2, Math.round(size / 26));
  // Small portraits get a closer head-and-shoulders crop so faces stay readable
  const tight = size <= 52;

  return (
    <div
      className={className}
      role="img"
      aria-label={p.name}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `${rw}px solid ${ring}`,
        boxShadow: shadow ? '0 8px 22px rgba(15, 23, 42, 0.12)' : undefined,
        background: p.bg,
        overflow: 'hidden',
        flexShrink: 0,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <svg viewBox={tight ? '15 13 90 90' : '0 0 120 120'} width="100%" height="100%" style={{ display: 'block' }}>
        <defs>
          <clipPath id={clip}>
            {tight ? <circle cx="60" cy="58" r="45" /> : <circle cx="60" cy="60" r="60" />}
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <rect width="120" height="120" fill={p.bg} />
          <circle cx="60" cy="64" r="46" fill="#fff" fillOpacity={0.45} />

          <g className="av-breathe">
            {/* Back hair (long styles frame the face) */}
            {p.hairStyle === 'long' && (
              <path d="M33 60 C29 31 44 19 60 19 C77 19 92 31 87 60 L93 104 C80 112 40 112 27 104 Z" fill={p.hair} />
            )}

            {/* Shoulders */}
            {kid ? (
              <path d="M24 128 C26 104 42 95 60 95 C78 95 94 104 96 128 Z" fill={p.shirt} />
            ) : (
              <path d="M14 126 C16 97 36 86 60 86 C84 86 104 97 106 126 Z" fill={p.shirt} />
            )}
            <path
              d={kid ? 'M52 96 Q60 103 68 96' : 'M50 87 L60 99 L70 87'}
              stroke="#fff"
              strokeOpacity={0.6}
              strokeWidth={2.4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Neck */}
            <path d={kid ? 'M53 74 h14 v18 c0 4 -3 6 -7 6 s-7 -2 -7 -6z' : 'M51 70 h18 v14 c0 5 -4 8 -9 8 s-9 -3 -9 -8z'} fill={p.skin} />
            <path d={kid ? 'M53 78 h14 v4 c-5 2.6 -9 2.6 -14 0z' : 'M51 74 h18 v4 c-6 3 -12 3 -18 0z'} fill="#000" fillOpacity={0.08} />

            {/* Ears + head */}
            <circle cx={kid ? 38.5 : 39} cy={kid ? 61 : 57} r={kid ? 5 : 5.2} fill={p.skin} />
            <circle cx={kid ? 81.5 : 81} cy={kid ? 61 : 57} r={kid ? 5 : 5.2} fill={p.skin} />
            <ellipse cx="60" cy={kid ? 59 : 54} rx={kid ? 22 : 21} ry={kid ? 22.5 : 23} fill={p.skin} />

            <FrontHair style={p.hairStyle} color={p.hair} />
            <Face mood={mood} kid={kid} glasses={p.glasses} />

            {sweat && (
              <path
                className="av-sweat"
                d="M88 32 C90.5 37 92.5 39.5 92.5 42 A4.5 4.5 0 0 1 83.5 42 C83.5 39.5 85.5 37 88 32 Z"
                fill="#38BDF8"
              />
            )}
          </g>
        </g>
      </svg>
    </div>
  );
};

/** Overlapping portrait stack (e.g. the family or the founders). */
export const AvatarStack: React.FC<{
  people: { who: PersonId; mood?: Mood }[];
  size?: number;
  overlap?: number;
  ring?: string;
}> = ({ people, size = 40, overlap = 0.3, ring = '#FFFFFF' }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center' }}>
    {people.map((p, i) => (
      <Avatar
        key={p.who}
        who={p.who}
        mood={p.mood}
        size={p.who === 'uri' ? Math.round(size * 0.86) : size}
        ring={ring}
        style={{ marginLeft: i === 0 ? 0 : -Math.round(size * overlap), zIndex: people.length - i, position: 'relative' }}
      />
    ))}
  </div>
);
