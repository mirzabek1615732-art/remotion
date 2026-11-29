import React from 'react';
import {random} from 'remotion';
import {COLORS} from '../theme';

/* ------------------------------------------------------------------ *
 * New Year set pieces (Episode 6 on). All SVG, origin noted per piece,
 * same thick ink outline as the characters. Deterministic: every random
 * value comes from remotion's seeded random().
 * ------------------------------------------------------------------ */

const INK = COLORS.ink;
const F = 'Montserrat';
export const GOLD = '#FBBF24';
export const GOLD_DARK = '#B45309';
export const PINE = '#15803D';
export const PINE_DARK = '#166534';
export const NIGHT = '#0B1533';
export const NIGHT2 = '#1E1B4B';
const BULBS = [COLORS.yellow, COLORS.red, '#38BDF8', COLORS.green, '#F472B6', COLORS.orange];

/** Falling snow over an area. t = frame. depth layers drift at different speeds (parallax). */
export const Snowfall: React.FC<{t: number; count?: number; seed?: string; area?: [number, number, number, number]; speed?: number; wind?: number; size?: number; opacity?: number; swirl?: number}> = ({
  t,
  count = 70,
  seed = 'snow',
  area = [0, 0, 1080, 1920],
  speed = 1,
  wind = 0.6,
  size = 1,
  opacity = 0.95,
  swirl = 0,
}) => {
  const [ax, ay, aw, ah] = area;
  return (
    <g opacity={opacity}>
      {Array.from({length: count}).map((_, i) => {
        const depth = 0.4 + random(`${seed}d${i}`) * 0.9;
        const r = (3 + depth * 7) * size;
        const vy = (1.6 + depth * 3.2) * speed;
        const y0 = random(`${seed}y${i}`) * ah;
        const x0 = random(`${seed}x${i}`) * aw;
        const y = ay + ((y0 + t * vy) % (ah + 40)) - 20;
        let x = ax + ((x0 + t * wind * depth + Math.sin(t / 20 + i) * 14 + aw * 4) % aw);
        if (swirl > 0) {
          const a = t / 9 + i;
          x += Math.cos(a) * 60 * swirl * depth;
        }
        return <circle key={i} cx={x} cy={y} r={r} fill={COLORS.white} opacity={0.45 + depth * 0.5} />;
      })}
    </g>
  );
};

/** Night sky with a moon, twinkling stars and soft snowy hills. Fills 1080×1920. */
export const NightSky: React.FC<{t: number; hills?: boolean; id: string}> = ({t, hills = true, id}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#070D24" />
        <stop offset="60%" stopColor={NIGHT2} />
        <stop offset="100%" stopColor="#3B2A7A" />
      </linearGradient>
      <radialGradient id={`${id}-moon`}>
        <stop offset="0%" stopColor="#FEF9C3" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#FEF9C3" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#${id}-sky)`} />
    <circle cx={800} cy={420} r={260} fill={`url(#${id}-moon)`} />
    <circle cx={800} cy={420} r={96} fill="#FEF3C7" stroke={INK} strokeWidth={6} />
    <circle cx={770} cy={400} r={18} fill="#FDE68A" />
    <circle cx={830} cy={450} r={12} fill="#FDE68A" />
    {Array.from({length: 40}).map((_, i) => {
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t / 8 + i * 1.7));
      return <circle key={i} cx={random(`st${i}`) * 1080} cy={random(`sty${i}`) * 1100} r={1.5 + random(`str${i}`) * 3} fill={COLORS.white} opacity={tw} />;
    })}
    {hills ? (
      <g>
        <path d="M 0 1500 Q 260 1360 560 1480 Q 820 1580 1080 1440 L 1080 1920 L 0 1920 Z" fill="#C7D2FE" stroke={INK} strokeWidth={6} />
        <path d="M 0 1640 Q 300 1540 640 1640 Q 880 1710 1080 1620 L 1080 1920 L 0 1920 Z" fill="#EEF2FF" stroke={INK} strokeWidth={6} />
        {[150, 330, 880].map((x, i) => (
          <g key={x} transform={`translate(${x} ${[1450, 1430, 1470][i]}) scale(${[0.8, 0.6, 0.7][i]})`}>
            <path d="M 0 -170 L 70 -40 L 40 -40 L 90 40 L -90 40 L -40 -40 L -70 -40 Z" fill={PINE_DARK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M 0 -170 L 30 -112 L -30 -112 Z" fill={COLORS.white} />
          </g>
        ))}
      </g>
    ) : null}
  </g>
);

/**
 * Ali's room window at night. Origin = window centre. `open` swings both sashes in (0…1).
 * The outside shows sky + snow; children are drawn inside the opening (e.g. Qorbobo's face on the glass).
 */
export const WinterWindow: React.FC<{x: number; y: number; w?: number; h?: number; t: number; open?: number; glow?: number; id: string; children?: React.ReactNode}> = ({x, y, w = 420, h = 520, t, open = 0, glow = 0, id, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id={`${id}-pane`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} />
    </clipPath>
    <g clipPath={`url(#${id}-pane)`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0F1B4D" />
      <circle cx={w * 0.22} cy={-h * 0.22} r={44} fill="#FEF3C7" />
      {Array.from({length: 14}).map((_, i) => (
        <circle key={i} cx={-w / 2 + random(`${id}s${i}`) * w} cy={-h / 2 + random(`${id}sy${i}`) * h * 0.6} r={2 + random(`${id}sr${i}`) * 2} fill={COLORS.white} opacity={0.5 + 0.5 * Math.abs(Math.sin(t / 7 + i))} />
      ))}
      <path d={`M ${-w / 2} ${h * 0.3} Q 0 ${h * 0.16} ${w / 2} ${h * 0.32} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`} fill="#E0E7FF" />
      <Snowfall t={t} count={26} seed={`${id}fl`} area={[-w / 2, -h / 2, w, h]} size={0.8} />
      {glow > 0 ? <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={COLORS.yellow} opacity={glow * 0.35} /> : null}
      {children}
    </g>
    {/* sashes: shrink toward the hinges as they swing open */}
    {[-1, 1].map((side) => {
      const sw = (w / 2) * (1 - open * 0.82);
      const x0 = side === -1 ? -w / 2 : w / 2 - sw;
      return (
        <g key={side}>
          <rect x={x0} y={-h / 2} width={sw} height={h} fill="#BFDBFE" opacity={0.16 + open * 0.2} />
          <rect x={x0} y={-h / 2} width={sw} height={h} fill="none" stroke="#F8FAFC" strokeWidth={16} />
          <rect x={x0} y={-h / 2} width={sw} height={h} fill="none" stroke={INK} strokeWidth={5} />
          <line x1={x0} x2={x0 + sw} y1={0} y2={0} stroke="#F8FAFC" strokeWidth={12} />
          {/* frost in the corners */}
          <path d={`M ${x0} ${h / 2} q ${sw * 0.25} -40 ${sw * 0.5} 0 Z`} fill={COLORS.white} opacity={0.8 * (1 - open)} />
        </g>
      );
    })}
    <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={8} fill="none" stroke="#7C4A2D" strokeWidth={26} />
    <rect x={-w / 2 - 34} y={-h / 2 - 34} width={w + 68} height={h + 68} rx={10} fill="none" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 - 50} y={h / 2 + 18} width={w + 100} height={30} rx={8} fill="#8B5A3C" stroke={INK} strokeWidth={6} />
    {/* snow on the sill */}
    <path d={`M ${-w / 2 - 44} ${h / 2 + 20} Q ${-w / 4} ${h / 2 - 6} 0 ${h / 2 + 14} Q ${w / 4} ${h / 2 - 4} ${w / 2 + 44} ${h / 2 + 20} Z`} fill={COLORS.white} stroke={INK} strokeWidth={4} opacity={1 - open} />
  </g>
);

/** Decorated New Year tree with blinking lights and a star. Origin = bottom centre of the pot. */
export const NewYearTree: React.FC<{x: number; y: number; scale?: number; t: number; glow?: number}> = ({x, y, scale = 1, t, glow = 1}) => {
  const tiers = [
    {y: -200, w: 300, h: 230},
    {y: -360, w: 240, h: 210},
    {y: -500, w: 170, h: 180},
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-70} y={-90} width={140} height={90} rx={12} fill={COLORS.red} stroke={INK} strokeWidth={6} />
      <rect x={-80} y={-100} width={160} height={30} rx={8} fill={COLORS.redDark} stroke={INK} strokeWidth={6} />
      <rect x={-20} y={-140} width={40} height={50} fill="#7C4A2D" stroke={INK} strokeWidth={5} />
      {tiers.map((tr, i) => (
        <path key={i} d={`M 0 ${tr.y - tr.h} Q ${-tr.w * 0.3} ${tr.y - tr.h * 0.4} ${-tr.w / 2} ${tr.y} Q 0 ${tr.y + 26} ${tr.w / 2} ${tr.y} Q ${tr.w * 0.3} ${tr.y - tr.h * 0.4} 0 ${tr.y - tr.h} Z`} fill={i % 2 ? PINE : PINE_DARK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      ))}
      {/* tinsel */}
      {[-170, -330, -470].map((ty, i) => (
        <path key={i} d={`M ${-120 + i * 26} ${ty} Q 0 ${ty + 34} ${120 - i * 26} ${ty - 10}`} stroke={GOLD} strokeWidth={7} fill="none" strokeLinecap="round" />
      ))}
      {/* baubles + bulbs */}
      {Array.from({length: 16}).map((_, i) => {
        const ty = -150 - (i % 8) * 60 - random(`tb${i}`) * 20;
        const spread = 130 - (-(ty + 150) / 520) * 100;
        const bx = (random(`tbx${i}`) * 2 - 1) * spread * 0.8;
        const c = BULBS[i % BULBS.length];
        const on = 0.35 + 0.65 * glow * Math.max(0, Math.sin(t / 6 + i * 1.9));
        return i % 2 ? (
          <g key={i}>
            <circle cx={bx} cy={ty} r={20} fill={c} opacity={on * 0.45} />
            <circle cx={bx} cy={ty} r={9} fill={c} stroke={INK} strokeWidth={3} />
          </g>
        ) : (
          <g key={i}>
            <circle cx={bx} cy={ty} r={17} fill={c} stroke={INK} strokeWidth={5} />
            <circle cx={bx - 5} cy={ty - 5} r={5} fill={COLORS.white} opacity={0.7} />
          </g>
        );
      })}
      {/* star */}
      <g transform={`translate(0 -690) rotate(${Math.sin(t / 20) * 6}) scale(${1 + 0.06 * Math.sin(t / 5)})`}>
        <circle r={70} fill={COLORS.yellow} opacity={0.25 * glow} />
        <path d="M 0 -52 L 15 -16 L 54 -14 L 24 10 L 34 48 L 0 26 L -34 48 L -24 10 L -54 -14 L -15 -16 Z" fill={COLORS.yellow} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** A string of bulbs sagging across the top of a room. */
export const Garland: React.FC<{y: number; t: number; x0?: number; x1?: number; sag?: number; count?: number; glow?: number}> = ({y, t, x0 = -40, x1 = 1120, sag = 90, count = 13, glow = 1}) => (
  <g>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} stroke={INK} strokeWidth={5} fill="none" />
    {Array.from({length: count}).map((_, i) => {
      const u = (i + 0.5) / count;
      const bx = x0 + (x1 - x0) * u;
      const by = y + sag * 2 * 2 * u * (1 - u);
      const c = BULBS[i % BULBS.length];
      const on = 0.3 + 0.7 * glow * (Math.sin(t / 5 + i * 2.1) > -0.2 ? 1 : 0.25);
      return (
        <g key={i} transform={`translate(${bx} ${by}) rotate(${(u - 0.5) * 30})`}>
          <circle cy={22} r={30} fill={c} opacity={0.3 * on} />
          <rect x={-7} y={-2} width={14} height={12} fill="#475569" stroke={INK} strokeWidth={3} />
          <path d="M -12 10 Q -16 36 0 40 Q 16 36 12 10 Z" fill={c} stroke={INK} strokeWidth={3} opacity={0.55 + 0.45 * on} />
        </g>
      );
    })}
  </g>
);

/**
 * Gift box. Origin = bottom centre. lid: 0 closed … 1 flown off (up and away). glow: 0…1 light leaking out.
 * shake: wobble while it waits to be opened.
 */
export const GiftBox: React.FC<{w?: number; h?: number; lid?: number; glow?: number; shake?: number; t?: number; color?: string; ribbon?: string; id: string}> = ({
  w = 300,
  h = 230,
  lid = 0,
  glow = 0,
  shake = 0,
  t = 0,
  color = '#7C3AED',
  ribbon = GOLD,
  id,
}) => {
  const wob = shake * Math.sin(t * 1.3) * 4;
  const lidY = -h - lid * 260;
  const lidRot = lid * -38;
  const lidX = lid * 120;
  return (
    <g transform={`rotate(${wob} 0 0)`}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="#FFF7CC" stopOpacity={0.95} />
          <stop offset="50%" stopColor={COLORS.yellow} stopOpacity={0.45} />
          <stop offset="100%" stopColor={COLORS.yellow} stopOpacity={0} />
        </radialGradient>
      </defs>
      {glow > 0 ? <ellipse cx={0} cy={-h * 0.6} rx={w * 1.2} ry={h * 1.3} fill={`url(#${id}-glow)`} opacity={glow} /> : null}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill={color} stroke={INK} strokeWidth={7} />
      <rect x={w * 0.12} y={-h} width={w * 0.2} height={h} fill="#000" opacity={0.12} />
      <rect x={-w * 0.08} y={-h} width={w * 0.16} height={h} fill={ribbon} stroke={INK} strokeWidth={5} />
      {/* opening light */}
      {lid > 0.05 ? <ellipse cx={0} cy={-h} rx={w / 2 - 8} ry={16} fill="#FFF7CC" stroke={INK} strokeWidth={4} /> : null}
      <g transform={`translate(${lidX} ${lidY}) rotate(${lidRot})`}>
        <rect x={-w / 2 - 18} y={-50} width={w + 36} height={54} rx={10} fill={color} stroke={INK} strokeWidth={7} />
        <rect x={-w * 0.08} y={-50} width={w * 0.16} height={54} fill={ribbon} stroke={INK} strokeWidth={5} />
        <path d="M 0 -50 Q -70 -130 -90 -80 Q -96 -48 0 -50 Z" fill={ribbon} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 0 -50 Q 70 -130 90 -80 Q 96 -48 0 -50 Z" fill={ribbon} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cy={-52} r={16} fill={ribbon} stroke={INK} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Rotating god rays from a point. Origin = source. */
export const LightBeams: React.FC<{t: number; intensity?: number; count?: number; length?: number; color?: string}> = ({t, intensity = 1, count = 12, length = 1400, color = '#FFF7CC'}) => (
  <g opacity={intensity}>
    {Array.from({length: count}).map((_, i) => {
      const a = (i / count) * 360 + t * 0.6;
      const wdt = 70 + 40 * Math.sin(i * 2.3);
      return <path key={i} d={`M 0 0 L ${-wdt} ${-length} L ${wdt} ${-length} Z`} fill={color} opacity={0.16 + 0.08 * Math.sin(t / 6 + i)} transform={`rotate(${a})`} />;
    })}
  </g>
);

/** Little four-point sparkles around a point. */
export const Sparkles: React.FC<{t: number; count?: number; r?: number; seed?: string; color?: string}> = ({t, count = 8, r = 160, seed = 'sp', color = COLORS.white}) => (
  <g>
    {Array.from({length: count}).map((_, i) => {
      const a = random(`${seed}a${i}`) * Math.PI * 2;
      const d = r * (0.5 + random(`${seed}d${i}`) * 0.6);
      const s = Math.max(0, Math.sin(t / 4 + i * 1.3));
      return <path key={i} d="M 0 -16 L 5 -5 L 16 0 L 5 5 L 0 16 L -5 5 L -16 0 L -5 -5 Z" fill={color} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) scale(${0.4 + s})`} opacity={s} />;
    })}
  </g>
);

/** Word positions on the letter (word-wrapped at ~20 characters per row), relative to the letter's centre. */
export const letterLayout = (words: string[], w = 760, h = 900) => {
  const out: Array<{word: string; x: number; y: number; w: number}> = [];
  let row = 0;
  let len = 0;
  let x = -w / 2 + 110;
  words.forEach((wd) => {
    if (len + wd.length > 20 && len > 0) {
      row++;
      len = 0;
      x = -w / 2 + 110;
    }
    const ww = wd.length * 25.5;
    out.push({word: wd, x, y: -h / 2 + 200 + row * 62, w: ww});
    x += ww + 20;
    len += wd.length + 1;
  });
  return out;
};

/** Ali's letter. Origin = centre. `shown` = number of words written; `eight` 0…1 the giant 8.0 drawn in. */
export const Letter: React.FC<{w?: number; h?: number; words: string[]; shown: number; eight?: number; highlight?: string[]}> = ({w = 760, h = 900, words, shown, eight = 0, highlight = []}) => (
  <g>
    <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={18} fill={INK} opacity={0.3} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#FFFBEB" stroke={INK} strokeWidth={7} />
    {Array.from({length: 12}).map((_, i) => (
      <line key={i} x1={-w / 2 + 40} x2={w / 2 - 40} y1={-h / 2 + 150 + i * 62} y2={-h / 2 + 150 + i * 62} stroke="#BFDBFE" strokeWidth={3} />
    ))}
    <line x1={-w / 2 + 90} x2={-w / 2 + 90} y1={-h / 2 + 20} y2={h / 2 - 20} stroke="#FCA5A5" strokeWidth={4} />
    {/* snowflake stamp */}
    <g transform={`translate(${w / 2 - 80} ${-h / 2 + 80})`}>
      <rect x={-48} y={-58} width={96} height={116} rx={6} fill="#DBEAFE" stroke={INK} strokeWidth={4} strokeDasharray="8 6" />
      <path d="M -26 0 L 26 0 M -13 -22 L 13 22 M -13 22 L 13 -22" stroke={COLORS.blue} strokeWidth={7} strokeLinecap="round" />
    </g>
    {/* one <text> per row so the browser spaces the words; unwritten words stay transparent */}
    {(() => {
      const lay = letterLayout(words, w, h);
      const rows = [...new Set(lay.map((p) => p.y))];
      return rows.map((y) => (
        <text key={y} x={-w / 2 + 110} y={y} fontFamily={F} fontWeight={800} fontSize={40} transform={`rotate(-1.5 ${-w / 2 + 110} ${y})`}>
          {lay.map((p, i) =>
            p.y === y ? (
              <tspan key={i} fill={highlight.includes(p.word) ? COLORS.redDark : COLORS.navy} fillOpacity={i < shown ? 1 : 0}>
                {p.word + ' '}
              </tspan>
            ) : null,
          )}
        </text>
      ));
    })()}
    {/* the giant 8.0, drawn in with a stroke reveal */}
    {eight > 0 ? (
      <g transform={`translate(0 ${h / 2 - 210}) rotate(-6)`}>
        <text textAnchor="middle" y={70} fontFamily={F} fontWeight={900} fontSize={230} fill="none" stroke={COLORS.red} strokeWidth={10} strokeDasharray={1400} strokeDashoffset={1400 * (1 - eight)}>
          8.0
        </text>
        <text textAnchor="middle" y={70} fontFamily={F} fontWeight={900} fontSize={230} fill={COLORS.red} opacity={Math.max(0, eight * 2 - 1)}>
          8.0
        </text>
        {eight > 0.6 ? <ellipse cx={0} cy={0} rx={250 * Math.min(1, (eight - 0.6) * 2.5)} ry={130 * Math.min(1, (eight - 0.6) * 2.5)} fill="none" stroke={COLORS.red} strokeWidth={8} /> : null}
      </g>
    ) : null}
  </g>
);

/** Envelope with a heart-free snowflake seal. Origin = centre; flap 0 open … 1 closed. */
export const Envelope: React.FC<{w?: number; h?: number; flap?: number; glow?: number}> = ({w = 360, h = 240, flap = 1, glow = 0}) => (
  <g>
    {glow > 0 ? <ellipse rx={w * 0.9} ry={h * 0.9} fill={COLORS.yellow} opacity={0.3 * glow} /> : null}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#FEF3C7" stroke={INK} strokeWidth={7} />
    <path d={`M ${-w / 2} ${h / 2} L 0 0 L ${w / 2} ${h / 2}`} stroke={INK} strokeWidth={5} fill="none" />
    <path d={`M ${-w / 2} ${-h / 2} L 0 ${-h / 2 + h * 0.62 * (flap * 2 - 1)} L ${w / 2} ${-h / 2} Z`} fill="#FDE68A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {flap > 0.8 ? (
      <g transform={`translate(0 ${-h / 2 + h * 0.62 * (flap * 2 - 1)})`}>
        <circle r={30} fill={COLORS.red} stroke={INK} strokeWidth={5} />
        <path d="M -14 0 L 14 0 M -7 -12 L 7 12 M -7 12 L 7 -12" stroke={COLORS.white} strokeWidth={4} strokeLinecap="round" />
      </g>
    ) : null}
    <text x={-w / 2 + 30} y={h / 2 - 30} fontFamily={F} fontWeight={800} fontSize={28} fill={COLORS.navy}>
      QORBOBOGA
    </text>
  </g>
);

/** A book with a title on the cover. Origin = centre. */
export const TitledBook: React.FC<{w?: number; h?: number; title: string; sub?: string; color?: string}> = ({w = 260, h = 340, title, sub, color = COLORS.blue}) => (
  <g>
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={14} fill={INK} opacity={0.3} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={color} stroke={INK} strokeWidth={7} />
    <rect x={-w / 2} y={-h / 2} width={34} height={h} rx={10} fill="#000" opacity={0.18} />
    <rect x={-w / 2 + 50} y={-h / 2 + 50} width={w - 80} height={h * 0.34} rx={10} fill={COLORS.white} stroke={INK} strokeWidth={5} />
    <text x={17} y={-h / 2 + 50 + h * 0.17 + 14} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={Math.min(44, (w - 110) / (title.length * 0.74))} fill={COLORS.navy}>
      {title}
    </text>
    {sub ? (
      <text x={17} y={h / 2 - 50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill={COLORS.white}>
        {sub}
      </text>
    ) : null}
  </g>
);

/** Over-ear headphones (prop on its own, flying out of the box). Origin = centre of the band. */
export const HeadphonesProp: React.FC<{scale?: number}> = ({scale = 1}) => (
  <g transform={`scale(${scale})`}>
    <path d="M -110 60 Q -120 -110 0 -112 Q 120 -110 110 60" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M -110 60 Q -120 -110 0 -112 Q 120 -110 110 60" stroke={COLORS.orange} strokeWidth={12} fill="none" strokeLinecap="round" />
    <rect x={-148} y={20} width={64} height={110} rx={28} fill={COLORS.orange} stroke={INK} strokeWidth={6} />
    <rect x={84} y={20} width={64} height={110} rx={28} fill={COLORS.orange} stroke={INK} strokeWidth={6} />
    <rect x={-136} y={40} width={22} height={70} rx={10} fill={COLORS.navy} />
    <rect x={114} y={40} width={22} height={70} rx={10} fill={COLORS.navy} />
  </g>
);

/** Folded note that opens into a card. Origin = centre. unfold 0 folded … 1 flat. */
export const NoteCard: React.FC<{lines: string[]; unfold?: number; w?: number; h?: number; accent?: string}> = ({lines, unfold = 1, w = 820, h = 380, accent = COLORS.red}) => {
  const sy = 0.12 + 0.88 * unfold;
  return (
    <g transform={`scale(${0.6 + 0.4 * unfold} ${sy})`}>
      <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={20} fill={INK} opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#FFFBEB" stroke={INK} strokeWidth={8} />
      <rect x={-60} y={-h / 2 - 22} width={120} height={44} rx={6} fill="#FDE68A" opacity={0.9} stroke={INK} strokeWidth={3} transform="rotate(-4)" />
      {unfold > 0.5
        ? lines.map((l, i) => (
            <text key={i} y={-((lines.length - 1) * 92) / 2 + i * 92 + 34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={88} fill={i === lines.length - 1 ? accent : COLORS.navy} opacity={Math.min(1, (unfold - 0.5) * 3)}>
              {l}
            </text>
          ))
        : null}
    </g>
  );
};

/** The dream prize: a golden "IELTS 8.0" medal with a shine sweep. Origin = centre. */
export const GoldenEight: React.FC<{t: number; scale?: number; label?: string}> = ({t, scale = 1, label = '8.0'}) => {
  const sweep = ((t * 9) % 900) - 450;
  return (
    <g transform={`scale(${scale})`}>
      <clipPath id="g8clip">
        <circle r={230} />
      </clipPath>
      <path d="M -120 160 L -170 430 L -90 390 L -40 460 L 0 200 Z" fill={COLORS.red} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 120 160 L 170 430 L 90 390 L 40 460 L 0 200 Z" fill={COLORS.blue} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle r={240} fill={GOLD_DARK} stroke={INK} strokeWidth={9} />
      <circle r={205} fill={GOLD} stroke={INK} strokeWidth={6} />
      <circle r={176} fill="none" stroke="#FDE68A" strokeWidth={8} strokeDasharray="4 18" />
      <g clipPath="url(#g8clip)">
        <rect x={sweep} y={-300} width={70} height={600} fill={COLORS.white} opacity={0.45} transform="rotate(20)" />
      </g>
      <text y={-62} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={64} fill={GOLD_DARK}>
        IELTS
      </text>
      <text y={92} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={170} fill={COLORS.white} stroke={GOLD_DARK} strokeWidth={14} paintOrder="stroke">
        {label}
      </text>
    </g>
  );
};

/** Wish bubble with an icon inside. Origin = centre. pop: 0 intact … 1 burst. */
export const WishBubble: React.FC<{r?: number; pop?: number; children: React.ReactNode; label?: string}> = ({r = 150, pop = 0, children, label}) => {
  if (pop >= 1) return null;
  if (pop > 0) {
    return (
      <g opacity={1 - pop}>
        {Array.from({length: 10}).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const d = r * (1 + pop * 0.8);
          return <path key={i} d={`M ${Math.cos(a) * r * 0.9} ${Math.sin(a) * r * 0.9} L ${Math.cos(a) * d} ${Math.sin(a) * d}`} stroke={COLORS.white} strokeWidth={8} strokeLinecap="round" />;
        })}
      </g>
    );
  }
  return (
    <g>
      <circle r={r} fill="#E0F2FE" opacity={0.35} stroke={COLORS.white} strokeWidth={7} />
      <path d={`M ${-r * 0.55} ${-r * 0.45} Q ${-r * 0.3} ${-r * 0.75} 0 ${-r * 0.78}`} stroke={COLORS.white} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
      {children}
      {label ? (
        <g transform={`translate(0 ${r + 20})`}>
          <rect x={-label.length * 13 - 22} y={-26} width={label.length * 26 + 44} height={52} rx={26} fill={COLORS.white} stroke={INK} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={32} fill={COLORS.navy}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

export const PhoneIcon: React.FC<{t?: number}> = ({t = 0}) => (
  <g transform={`rotate(${Math.sin(t / 8) * 14})`}>
    <rect x={-52} y={-92} width={104} height={184} rx={18} fill="#0F172A" stroke={INK} strokeWidth={6} />
    <rect x={-42} y={-76} width={84} height={150} rx={8} fill="#60A5FA" />
    <path d="M -42 10 L -10 -30 L 18 6 L 42 -18 L 42 74 L -42 74 Z" fill="#A78BFA" />
    <rect x={-16} y={-88} width={32} height={6} rx={3} fill="#334155" />
  </g>
);

export const MoneyIcon: React.FC = () => (
  <g>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i * 10 - 10} ${-i * 18 + 20}) rotate(${-8 + i * 6})`}>
        <rect x={-80} y={-40} width={160} height={80} rx={8} fill="#86EFAC" stroke={INK} strokeWidth={5} />
        <circle r={24} fill="#22C55E" stroke={INK} strokeWidth={4} />
        <text y={10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={COLORS.white}>
          $
        </text>
      </g>
    ))}
  </g>
);

export const JacketIcon: React.FC = () => (
  <g>
    <path d="M -40 -80 L -100 -50 L -120 40 L -80 50 L -72 -10 L -70 80 L 70 80 L 72 -10 L 80 50 L 120 40 L 100 -50 L 40 -80 Q 0 -50 -40 -80 Z" fill="#F472B6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -60 L 0 80" stroke={INK} strokeWidth={5} />
    <path d="M -40 -80 Q 0 -30 40 -80" stroke={INK} strokeWidth={5} fill="#FBCFE8" />
  </g>
);

/** Firework burst. Origin = burst centre. t = frames since launch peak (negative = not yet). */
export const Firework: React.FC<{t: number; color?: string; r?: number; seed?: string}> = ({t, color = COLORS.yellow, r = 170, seed = 'fw'}) => {
  if (t < 0 || t > 40) return null;
  const p = t / 40;
  const ease = 1 - (1 - p) * (1 - p);
  return (
    <g opacity={1 - p * p}>
      {Array.from({length: 16}).map((_, i) => {
        const a = (i / 16) * Math.PI * 2 + random(`${seed}${i}`) * 0.2;
        const d = r * ease;
        const fall = p * p * 60;
        return (
          <g key={i}>
            <line x1={Math.cos(a) * d * 0.6} y1={Math.sin(a) * d * 0.6 + fall} x2={Math.cos(a) * d} y2={Math.sin(a) * d + fall} stroke={color} strokeWidth={6} strokeLinecap="round" />
            <circle cx={Math.cos(a) * d} cy={Math.sin(a) * d + fall} r={5} fill={COLORS.white} />
          </g>
        );
      })}
    </g>
  );
};

/** Essay task sheet Ali offers Qorbobo. Origin = centre. */
export const TaskSheet: React.FC<{w?: number; h?: number}> = ({w = 360, h = 460}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={COLORS.white} stroke={INK} strokeWidth={7} />
    <rect x={-w / 2} y={-h / 2} width={w} height={86} rx={12} fill={COLORS.red} stroke={INK} strokeWidth={7} />
    <text y={-h / 2 + 40} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill={COLORS.white}>
      WRITING
    </text>
    <text y={-h / 2 + 74} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={COLORS.yellow}>
      TASK 2
    </text>
    <text x={-w / 2 + 26} y={-h / 2 + 130} fontFamily={F} fontWeight={700} fontSize={22} fill={COLORS.navy}>
      Some people think...
    </text>
    {Array.from({length: 7}).map((_, i) => (
      <rect key={i} x={-w / 2 + 26} y={-h / 2 + 156 + i * 34} width={w - 52 - (i % 3) * 40} height={12} rx={6} fill="#CBD5E1" />
    ))}
    <text x={w / 2 - 26} y={h / 2 - 22} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={22} fill={COLORS.red}>
      250+ words
    </text>
  </g>
);
