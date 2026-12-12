import React from 'react';
import {COLORS} from '../../../theme';
import {F} from '../../ep07/scenes/common';

export {Chip, F, talkAmount} from '../../ep07/scenes/common';

const ink = COLORS.ink;
const HAND = 'Georgia, serif';

export type EssayMode = 'short' | 'very' | 'four';

/**
 * Ali's Writing Task 2 answer sheet. Origin = centre (w×h).
 * short: two thin paragraphs (the 190-word essay) · very: the page fills with "very very very…" · four: the planned
 * 4-paragraph essay (Intro / Body 1 / Body 2 / Xulosa). fill 0…1 = how much is written; mark 0…1 = red circle on the
 * "very" run.
 */
export const EssaySheet: React.FC<{w?: number; h?: number; mode: EssayMode; fill?: number; mark?: number; id: string}> = ({w = 640, h = 760, mode, fill = 1, mark = 0, id}) => {
  const x0 = -w / 2 + 40;
  const lineW = w - 80;
  const top = -h / 2 + 150;
  const paras = mode === 'four' ? [3, 4, 4, 3] : mode === 'short' ? [4, 3] : [14];
  const labels = mode === 'four' ? ['INTRO', 'BODY 1', 'BODY 2', 'XULOSA'] : [];
  const rows = paras.reduce((a, b) => a + b, 0);
  const visible = rows * fill;
  const lines: React.ReactNode[] = [];
  const tags: React.ReactNode[] = [];
  let r = 0;
  let y = top;
  paras.forEach((n, k) => {
    if (labels[k] && visible > r) {
      tags.push(
        <g key={labels[k]} transform={`translate(${w / 2 - 20} ${y + 4})`}>
          <rect x={-150} y={-22} width={150} height={40} rx={20} fill={COLORS.green} stroke={ink} strokeWidth={4} />
          <text x={-75} y={7} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={22} fill={COLORS.white}>
            {labels[k]}
          </text>
        </g>,
      );
    }
    for (let i = 0; i < n; i++) {
      const t = Math.max(0, Math.min(1, visible - r));
      const shortLast = i === n - 1 ? 0.55 : 1;
      const room = labels[k] && i === 0 ? lineW - 170 : lineW;
      const len = room * shortLast * (1 - ((r * 37) % 3) * 0.06) * t;
      if (t > 0) {
        if (mode === 'very' && r > 2) {
          lines.push(
            <g key={r}>
              <clipPath id={`es-${id}-${r}`}>
                <rect x={x0 - 4} y={y - 30} width={len + 8} height={48} />
              </clipPath>
              <text x={x0} y={y + 10} fontFamily={HAND} fontStyle="italic" fontWeight={700} fontSize={32} fill="#1D4ED8" clipPath={`url(#es-${id}-${r})`}>
                very very very very very very very
              </text>
            </g>,
          );
        } else {
          lines.push(<rect key={r} x={x0} y={y} width={len} height={12} rx={6} fill={mode === 'four' ? '#334155' : '#64748B'} />);
        }
      }
      r++;
      y += 38;
    }
    y += 22;
  });
  return (
    <g>
      <rect x={-w / 2 + 12} y={-h / 2 + 16} width={w} height={h} rx={20} fill={ink} opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#FFFDF7" stroke={ink} strokeWidth={7} />
      <rect x={-w / 2} y={-h / 2} width={w} height={96} rx={20} fill={COLORS.blue} stroke={ink} strokeWidth={7} />
      <rect x={-w / 2 + 4} y={-h / 2 + 50} width={w - 8} height={42} fill={COLORS.blue} />
      <text x={x0} y={-h / 2 + 62} fontFamily={F} fontWeight={900} fontSize={40} fill={COLORS.white}>
        WRITING TASK 2
      </text>
      <text x={w / 2 - 40} y={-h / 2 + 62} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={28} fill={COLORS.yellow}>
        ALI
      </text>
      {lines}
      {tags}
      {mark > 0 ? (
        <ellipse cx={0} cy={top + 8 * 38} rx={(w / 2 - 14) * mark} ry={200 * mark} fill="none" stroke={COLORS.red} strokeWidth={10} strokeDasharray="14 8" />
      ) : null}
    </g>
  );
};

/** Live word counter pill. Origin = centre. tone: neutral (white), bad (red), good (green). */
export const WordCounter: React.FC<{n: number; target?: number; tone?: 'neutral' | 'bad' | 'good'; flash?: number}> = ({n, target = 250, tone = 'neutral', flash = 0}) => {
  const bg = tone === 'bad' ? COLORS.red : tone === 'good' ? COLORS.green : COLORS.white;
  const fg = tone === 'neutral' ? COLORS.navy : COLORS.white;
  return (
    <g>
      <rect x={-210} y={-86} width={420} height={172} rx={40} fill={ink} opacity={0.35} transform="translate(8 12)" />
      <rect x={-210} y={-86} width={420} height={172} rx={40} fill={bg} stroke={ink} strokeWidth={7} />
      {flash > 0 ? <rect x={-210} y={-86} width={420} height={172} rx={40} fill={COLORS.white} opacity={flash * 0.6} /> : null}
      <text y={10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={96} fill={fg}>
        {Math.round(n)}
        <tspan fontSize={48} opacity={0.85}>
          {` / ${target}`}
        </tspan>
      </text>
      <text y={62} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} letterSpacing={4} fill={fg} opacity={0.9}>
        SO‘Z
      </text>
    </g>
  );
};

/** Examiner's magnifying glass with a big eye inside. Origin = lens centre. */
export const Magnifier: React.FC<{r?: number; look?: number}> = ({r = 150, look = 0}) => (
  <g>
    <line x1={r * 0.72} y1={r * 0.72} x2={r * 1.7} y2={r * 1.7} stroke={ink} strokeWidth={r * 0.32} strokeLinecap="round" />
    <line x1={r * 0.78} y1={r * 0.78} x2={r * 1.64} y2={r * 1.64} stroke="#7C2D12" strokeWidth={r * 0.2} strokeLinecap="round" />
    <circle r={r} fill="#E0F2FE" fillOpacity={0.55} stroke={ink} strokeWidth={14} />
    <circle r={r - 8} fill="none" stroke="#94A3B8" strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={r * 0.62} ry={r * 0.38} fill={COLORS.white} stroke={ink} strokeWidth={6} />
    <circle cx={look * r * 0.3} cy={0} r={r * 0.24} fill="#1E293B" />
    <circle cx={look * r * 0.3 - r * 0.07} cy={-r * 0.08} r={r * 0.07} fill={COLORS.white} />
    <path d={`M ${-r * 0.7} ${-r * 0.5} Q 0 ${-r * 0.78} ${r * 0.7} ${-r * 0.5}`} stroke={ink} strokeWidth={10} fill="none" strokeLinecap="round" />
    <text x={r * 1.2} y={r * 1.25} fontFamily={F} fontWeight={900} fontSize={r * 0.2} fill={COLORS.white} transform={`rotate(45 ${r * 1.2} ${r * 1.25})`} textAnchor="middle">
      EXAMINER
    </text>
  </g>
);
