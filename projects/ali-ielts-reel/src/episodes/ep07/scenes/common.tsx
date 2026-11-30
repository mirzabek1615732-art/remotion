import React from 'react';
import {COLORS} from '../../../theme';

export const F = 'Montserrat';
const ink = COLORS.ink;
const HAND = 'Georgia, serif';

/** Lip-flap amount while one of a character's lines plays (scene-local frames). */
export const talkAmount = (f: number, spans: Array<{localFrom: number; localTo: number}>) => {
  for (const s of spans) if (f >= s.localFrom && f < s.localTo) return 0.25 + 0.35 * Math.abs(Math.sin((f - s.localFrom) * 0.9));
  return 0;
};

export type FormAnswer = {
  text: string;
  /** 0…1 handwriting reveal */
  write: number;
  /** 0…1 red underline drawn under a wrong answer */
  underline?: number;
  /** 0…1 red cross-out */
  cross?: number;
  color?: string;
};

/** Handwritten answer revealed left to right on a line. Origin = start of the line (baseline). */
const Answer: React.FC<{a: FormAnswer; id: string; w: number}> = ({a, id, w}) => (
  <g>
    <clipPath id={`fa-${id}`}>
      <rect x={-10} y={-90} width={(w + 40) * a.write} height={140} />
    </clipPath>
    <text x={8} y={-8} fontFamily={HAND} fontStyle="italic" fontWeight={700} fontSize={70} fill={a.color ?? '#1D4ED8'} clipPath={`url(#fa-${id})`}>
      {a.text}
    </text>
    {a.underline ? <path d={`M 0 10 Q ${w * 0.25} 22 ${w * 0.5} 8 T ${w * a.underline} 12`} stroke={COLORS.red} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
    {a.cross ? <line x1={-6} y1={-34} x2={-6 + (w + 12) * a.cross} y2={-30} stroke={COLORS.red} strokeWidth={9} strokeLinecap="round" /> : null}
  </g>
);

/**
 * IELTS-style Listening Section 1 booking form. Origin = centre (card ~860×700).
 * `focus` highlights a field row (0 surname, 1 street).
 */
export const BookingForm: React.FC<{surname?: FormAnswer; street?: FormAnswer; focus?: number; marks?: Array<{row: number; ok: boolean; p: number}>}> = ({surname, street, focus = -1, marks = []}) => {
  const rows = [
    {label: 'First name:', fixed: 'Sarah'},
    {label: 'Surname:', answer: surname},
    {label: 'Street:', answer: street, suffix: 'Road'},
    {label: 'Phone:', fixed: '07700 900 431'},
  ];
  return (
    <g>
      <rect x={-430} y={-350} width={860} height={700} rx={30} fill={ink} opacity={0.3} transform="translate(10 14)" />
      <rect x={-430} y={-350} width={860} height={700} rx={30} fill="#FFFDF7" stroke={ink} strokeWidth={7} />
      <rect x={-430} y={-350} width={860} height={104} rx={30} fill={COLORS.blue} stroke={ink} strokeWidth={7} />
      <rect x={-426} y={-280} width={852} height={34} fill={COLORS.blue} />
      <text x={-390} y={-283} fontFamily={F} fontWeight={900} fontSize={40} fill={COLORS.white}>
        HOTEL BOOKING FORM
      </text>
      <text x={390} y={-283} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={26} fill={COLORS.yellow}>
        SECTION 1
      </text>
      {rows.map((r, i) => {
        const y = -170 + i * 140;
        const hi = focus === i;
        return (
          <g key={r.label}>
            {hi ? <rect x={-410} y={y - 78} width={820} height={112} rx={18} fill={COLORS.yellow} opacity={0.28} /> : null}
            <text x={-390} y={y} fontFamily={F} fontWeight={800} fontSize={44} fill={COLORS.navy}>
              {r.label}
            </text>
            {'fixed' in r && r.fixed ? (
              <text x={-90} y={y} fontFamily={HAND} fontStyle="italic" fontWeight={700} fontSize={58} fill="#334155">
                {r.fixed}
              </text>
            ) : (
              <g>
                <line x1={-90} y1={y + 12} x2={r.suffix ? 200 : 390} y2={y + 12} stroke={COLORS.navy} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
                {r.suffix ? (
                  <text x={220} y={y} fontFamily={F} fontWeight={700} fontSize={44} fill={COLORS.navy}>
                    {r.suffix}
                  </text>
                ) : null}
                {r.answer ? (
                  <g transform={`translate(-90 ${y + 8})`}>
                    <Answer a={r.answer} id={`r${i}`} w={r.suffix ? 290 : 420} />
                  </g>
                ) : null}
              </g>
            )}
            {marks
              .filter((m) => m.row === i && m.p > 0)
              .map((m) => (
                <g key={`m${i}`} transform={`translate(360 ${y - 20}) scale(${m.p})`}>
                  <circle r={40} fill={m.ok ? COLORS.green : COLORS.red} stroke={ink} strokeWidth={5} />
                  {m.ok ? <path d="M -18 2 L -5 15 L 20 -12" stroke={COLORS.white} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M -14 -14 L 14 14 M 14 -14 L -14 14" stroke={COLORS.white} strokeWidth={9} strokeLinecap="round" />}
                </g>
              ))}
          </g>
        );
      })}
    </g>
  );
};

/** Receptionist on the recording: a silhouette in a round frame with a headset; waves when `level` > 0. Origin = centre. */
export const Receptionist: React.FC<{t: number; level: number; r?: number}> = ({t, level, r = 120}) => (
  <g>
    {level > 0.05
      ? [0, 1, 2].map((i) => {
          const p = ((t / 14 + i / 3) % 1 + 1) % 1;
          return <circle key={i} r={r + 10 + p * 90} fill="none" stroke={COLORS.yellow} strokeWidth={8 * (1 - p)} opacity={level * (1 - p)} />;
        })
      : null}
    <circle r={r} fill="#1E293B" stroke={ink} strokeWidth={7} />
    <clipPath id="rcp-clip">
      <circle r={r - 6} />
    </clipPath>
    <g clipPath="url(#rcp-clip)">
      <rect x={-r} y={-r} width={r * 2} height={r * 2} fill="#7DD3FC" />
      <circle cx={0} cy={-18} r={r * 0.36} fill="#0F172A" />
      <path d={`M ${-r * 0.75} ${r} Q ${-r * 0.7} ${r * 0.28} 0 ${r * 0.26} Q ${r * 0.7} ${r * 0.28} ${r * 0.75} ${r} Z`} fill="#0F172A" />
      {/* hair bun */}
      <circle cx={r * 0.22} cy={-r * 0.48} r={r * 0.16} fill="#0F172A" />
      {/* headset */}
      <path d={`M ${-r * 0.4} ${-18} Q ${-r * 0.42} ${-r * 0.62} 0 ${-r * 0.64} Q ${r * 0.42} ${-r * 0.62} ${r * 0.4} ${-18}`} stroke={COLORS.yellow} strokeWidth={7} fill="none" />
      <path d={`M ${-r * 0.38} ${-6} Q ${-r * 0.36} ${r * 0.2} ${-r * 0.06} ${r * 0.12}`} stroke={COLORS.yellow} strokeWidth={5} fill="none" />
    </g>
    <g transform={`translate(${r * 0.7} ${r * 0.72})`}>
      <rect x={-64} y={-26} width={128} height={52} rx={26} fill={COLORS.red} stroke={ink} strokeWidth={5} />
      <text y={11} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={28} fill={COLORS.white}>
        AUDIO
      </text>
    </g>
  </g>
);

/** Row of letter tiles; the first `lit` light up, `pair` brackets two tiles (double T). Origin = centre. */
export const LetterTiles: React.FC<{letters: string[]; lit: number; size?: number; pair?: [number, number] | null; pairLabel?: string; color?: string; pulse?: number}> = ({letters, lit, size = 84, pair = null, pairLabel, color = COLORS.yellow, pulse = 0}) => {
  const gap = size * 0.16;
  const w = letters.length * size + (letters.length - 1) * gap;
  return (
    <g>
      {letters.map((l, i) => {
        const x = -w / 2 + i * (size + gap);
        const on = i < lit;
        const inPair = pair !== null && i >= pair[0] && i <= pair[1];
        const s = on && i === lit - 1 ? 1 + pulse * 0.12 : 1;
        return (
          <g key={i} transform={`translate(${x + size / 2} 0) scale(${s})`}>
            <rect x={-size / 2} y={-size / 2} width={size} height={size} rx={size * 0.18} fill={on ? (inPair ? COLORS.orange : color) : '#1E293B'} stroke={ink} strokeWidth={5} />
            <text y={size * 0.2} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={size * 0.6} fill={on ? COLORS.navy : '#475569'}>
              {l}
            </text>
          </g>
        );
      })}
      {pair ? (
        <g>
          <path
            d={`M ${-w / 2 + pair[0] * (size + gap)} ${size / 2 + 14} L ${-w / 2 + pair[0] * (size + gap)} ${size / 2 + 30} L ${-w / 2 + pair[1] * (size + gap) + size} ${size / 2 + 30} L ${-w / 2 + pair[1] * (size + gap) + size} ${size / 2 + 14}`}
            stroke={COLORS.orange}
            strokeWidth={7}
            fill="none"
            strokeLinejoin="round"
          />
          {pairLabel ? (
            <text x={-w / 2 + ((pair[0] + pair[1] + 1) / 2) * (size + gap) - gap / 2} y={size / 2 + 78} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={size * 0.46} fill={COLORS.orange} stroke={ink} strokeWidth={6} paintOrder="stroke">
              {pairLabel}
            </text>
          ) : null}
        </g>
      ) : null}
    </g>
  );
};

/** Listening score panel: "LISTENING  32/40" with the loss flying off. Origin = centre. */
export const ScoreTicker: React.FC<{score: number; loss: number; lossP: number; flash: number}> = ({score, loss, lossP, flash}) => (
  <g>
    <rect x={-330} y={-130} width={660} height={260} rx={36} fill={ink} opacity={0.35} transform="translate(10 14)" />
    <rect x={-330} y={-130} width={660} height={260} rx={36} fill="#0F172A" stroke={ink} strokeWidth={8} />
    {flash > 0 ? <rect x={-330} y={-130} width={660} height={260} rx={36} fill={COLORS.red} opacity={flash * 0.45} /> : null}
    <text y={-62} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} letterSpacing={4} fill={COLORS.yellow}>
      LISTENING
    </text>
    <text y={70} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={140} fill={COLORS.white}>
      {score}
      <tspan fontSize={70} fill="#94A3B8">
        /40
      </tspan>
    </text>
    {lossP > 0 ? (
      <g transform={`translate(${250 + lossP * 40} ${-60 - lossP * 120}) scale(${0.6 + Math.min(1, lossP * 2) * 0.6})`} opacity={1 - Math.max(0, lossP - 0.7) * 3}>
        <circle r={74} fill={COLORS.red} stroke={ink} strokeWidth={7} />
        <text y={26} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={76} fill={COLORS.white}>
          -{loss}
        </text>
      </g>
    ) : null}
  </g>
);

/** Small pill chip, SVG. Origin = centre. */
export const Chip: React.FC<{text: string; sub?: string; bg?: string; fg?: string; size?: number}> = ({text, sub, bg = COLORS.white, fg = COLORS.navy, size = 64}) => {
  const w = Math.max(text.length * size * 0.66 + 70, sub ? sub.length * size * 0.34 + 60 : 0);
  const h = sub ? size * 2.1 : size * 1.5;
  return (
    <g>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={h * 0.3} fill={ink} opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.3} fill={bg} stroke={ink} strokeWidth={6} />
      <text y={sub ? -size * 0.05 : size * 0.36} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={size} fill={fg}>
        {text}
      </text>
      {sub ? (
        <text y={size * 0.72} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={size * 0.5} fill={fg} opacity={0.8}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};
