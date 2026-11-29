import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Garland, NewYearTree, WinterWindow} from '../../../components/Festive';
import {tween} from '../../../components/anim';
import {COLORS} from '../../../theme';

export const F = 'Montserrat';

/** Lip-flap amount while one of a character's lines plays (scene-local frames). */
export const talkAmount = (f: number, spans: Array<{localFrom: number; localTo: number}>) => {
  for (const s of spans) if (f >= s.localFrom && f < s.localTo) return 0.25 + 0.35 * Math.abs(Math.sin((f - s.localFrom) * 0.9));
  return 0;
};

/**
 * Ali's room on New Year's Eve: evening wall, wood floor, snowy window, decorated tree, garland.
 * Parallax: `pan` moves layers at different rates. `warm` 0…1 adds the cosy lamp/light glow.
 */
export const FestiveRoom: React.FC<{
  t: number;
  id: string;
  pan?: number;
  windowX?: number;
  windowY?: number;
  windowOpen?: number;
  treeX?: number;
  treeScale?: number;
  warm?: number;
  glow?: number;
  floorY?: number;
  windowChildren?: React.ReactNode;
  showTree?: boolean;
}> = ({t, id, pan = 0, windowX = 700, windowY = 720, windowOpen = 0, treeX = 900, treeScale = 0.95, warm = 0.6, glow = 1, floorY = 1380, windowChildren, showTree = true}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#231C52" />
        <stop offset="100%" stopColor="#3B2F7A" />
      </linearGradient>
      <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8B5A3C" />
        <stop offset="100%" stopColor="#4A2E1E" />
      </linearGradient>
      <radialGradient id={`${id}-warm`} cx="0.3" cy="0.55" r="0.7">
        <stop offset="0%" stopColor="#FDBA74" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#FDBA74" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id}-wall)`} />
    {/* wallpaper: small snowflake pattern (far layer) */}
    <g transform={`translate(${pan * 0.2} 0)`} opacity={0.1}>
      {Array.from({length: 7}).map((_, r) =>
        Array.from({length: 8}).map((__, c) => (
          <path key={`${r}-${c}`} d="M -12 0 L 12 0 M -6 -10 L 6 10 M -6 10 L 6 -10" stroke={COLORS.white} strokeWidth={4} strokeLinecap="round" transform={`translate(${-100 + c * 170 + (r % 2) * 85} ${80 + r * 190})`} />
        )),
      )}
    </g>
    <g transform={`translate(${pan * 0.45} 0)`}>
      <WinterWindow x={windowX} y={windowY} t={t} id={`${id}-win`} open={windowOpen}>
        {windowChildren}
      </WinterWindow>
    </g>
    {/* floor */}
    <rect x={-200} y={floorY} width={1480} height={900} fill={`url(#${id}-floor)`} />
    <rect x={-200} y={floorY - 10} width={1480} height={20} fill="#3F2416" stroke={COLORS.ink} strokeWidth={4} />
    {Array.from({length: 9}).map((_, i) => (
      <line key={i} x1={-200 + i * 180 + pan * 0.8} x2={-320 + i * 220 + pan} y1={floorY + 10} y2={1920} stroke="#3F2416" strokeWidth={4} opacity={0.5} />
    ))}
    {showTree ? <NewYearTree x={treeX + pan * 0.7} y={floorY + 70} scale={treeScale} t={t} glow={glow} /> : null}
    <g transform={`translate(${pan * 0.6} 0)`}>
      <Garland y={-20} t={t} sag={70} glow={glow} />
    </g>
    <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id}-warm)`} opacity={warm} />
  </g>
);

/** Digital New Year countdown, origin = centre. */
export const CountdownBoard: React.FC<{text: string; label?: string; scale?: number}> = ({text, label = 'YANGI YILGACHA', scale = 1}) => (
  <g transform={`scale(${scale})`}>
    <rect x={-300} y={-110} width={600} height={220} rx={30} fill={COLORS.ink} opacity={0.35} transform="translate(10 14)" />
    <rect x={-300} y={-110} width={600} height={220} rx={30} fill="#0F172A" stroke={COLORS.ink} strokeWidth={8} />
    <rect x={-300} y={-110} width={600} height={64} rx={30} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={8} />
    <rect x={-300} y={-70} width={600} height={24} fill={COLORS.red} />
    <text y={-64} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill={COLORS.white}>
      {label}
    </text>
    <text y={74} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill={COLORS.yellow} letterSpacing={4}>
      {text}
    </text>
  </g>
);

/** One of the two final answer cards. Origin = centre. */
export const ChoiceCard: React.FC<{label: string; color: string; children: React.ReactNode; letter: string; w?: number; h?: number}> = ({label, color, children, letter, w = 420, h = 500}) => (
  <g>
    <rect x={-w / 2 + 12} y={-h / 2 + 16} width={w} height={h} rx={34} fill={COLORS.ink} opacity={0.35} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={8} />
    <rect x={-w / 2} y={h / 2 - 120} width={w} height={120} rx={34} fill={color} stroke={COLORS.ink} strokeWidth={8} />
    <rect x={-w / 2 + 4} y={h / 2 - 120} width={w - 8} height={40} fill={color} />
    <circle cx={-w / 2 + 50} cy={-h / 2 + 50} r={34} fill={color} stroke={COLORS.ink} strokeWidth={6} />
    <text x={-w / 2 + 50} y={-h / 2 + 64} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={40} fill={COLORS.white}>
      {letter}
    </text>
    <g transform={`translate(0 ${-50})`}>{children}</g>
    <text y={h / 2 - 42} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={label.length > 8 ? 54 : 62} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={8} paintOrder="stroke">
      {label}
    </text>
  </g>
);

/** Halftone + white border used on freeze frames (HTML overlay). p = 0…1 */
export const FreezeOverlay: React.FC<{p: number}> = ({p}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle, rgba(0,0,0,0) 0 3px, rgba(0,0,0,0.2) 3.5px)', backgroundSize: '14px 14px', mixBlendMode: 'multiply', opacity: p}} />
    <AbsoluteFill style={{border: `${24 * p}px solid ${COLORS.white}`}} />
  </AbsoluteFill>
);

/** Follow button (HTML). tap = frame of the tap; f = current frame. */
export const FollowButton: React.FC<{f: number; at: number; tap: number}> = ({f, at, tap}) => {
  const p = tween(f, [at, at + 8], [0, 1]);
  if (p <= 0) return null;
  const done = f >= tap;
  const press = f >= tap - 2 && f < tap + 4 ? 0.9 : 1;
  return (
    <div style={{transform: `scale(${p * press})`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, background: done ? COLORS.white : COLORS.blue, color: done ? COLORS.navy : COLORS.white, border: `6px solid ${COLORS.navy}`, borderRadius: 999, padding: '14px 40px', fontFamily: F, fontWeight: 900, fontSize: 46, boxShadow: '6px 8px 0 rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>
      {done ? 'OBUNA BO‘LDINGIZ' : '+ OBUNA BO‘LING'}
    </div>
  );
};
