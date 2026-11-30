import React from 'react';
import {spring, useCurrentFrame} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/* ------------------------------------------------------------------ *
 * Series-level cards that give viewers a reason to follow (Episode 7 on):
 *   MockTestTag     small running tag on every frame of every episode
 *   OpenLoopCard    names the next episode's cliffhanger
 *   AliXatosiCard   end card worth a screenshot: "ALI XATOSI #N" (#7–#10)
 * All HTML, absolute-positioned on the 1080×1920 canvas, outside the camera.
 * ------------------------------------------------------------------ */

const ink = COLORS.ink;

/**
 * Running tag, top-left, level with the school watermark (top-right). Never animated, so it reads as part of the
 * frame; keep titles' top edge below y≈210 as for the watermark.
 */
export const MockTestTag: React.FC<{text?: string}> = ({text = 'MOCK TEST: 11-QISMDA'}) => (
  <div
    style={{
      position: 'absolute',
      left: 44,
      top: 116,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: 'rgba(15,23,42,0.78)',
      border: `3px solid ${COLORS.yellow}`,
      borderRadius: 999,
      padding: '6px 18px 6px 10px',
      fontFamily: FONT_FAMILY,
      fontWeight: 900,
      fontSize: 24,
      letterSpacing: 1,
      color: COLORS.white,
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{width: 16, height: 16, borderRadius: 8, background: COLORS.red, display: 'inline-block', boxShadow: `0 0 0 3px rgba(239,68,68,0.35)`}} />
    {text}
  </div>
);

const useIn = (at: number, config = {damping: 13, stiffness: 170, mass: 0.7}) => {
  const f = useCurrentFrame();
  return {f, p: spring({frame: f - at, fps: 30, config})};
};

/** Cross and tick drawn as SVG (headless Chrome has no emoji font). */
export const MarkIcon: React.FC<{ok: boolean; size?: number}> = ({ok, size = 54}) => (
  <svg width={size} height={size} viewBox="-30 -30 60 60" style={{display: 'block', flex: 'none'}}>
    <circle r={27} fill={ok ? COLORS.green : COLORS.red} stroke={ink} strokeWidth={4} />
    {ok ? <path d="M -13 1 L -4 11 L 14 -10" stroke={COLORS.white} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M -10 -10 L 10 10 M 10 -10 L -10 10" stroke={COLORS.white} strokeWidth={7} strokeLinecap="round" />}
  </svg>
);

/** "KEYINGI QISM" cliffhanger card. top = y of the card's top edge. */
export const OpenLoopCard: React.FC<{at: number; top?: number; label?: string; lines: string[]; accent?: string[]; episode?: string}> = ({at, top = 760, label = 'KEYINGI QISM', lines, accent = [], episode}) => {
  const {f, p} = useIn(at);
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top, transform: `translateY(${(1 - p) * 60}px) scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.6)}}>
      <div style={{background: COLORS.navy, border: `6px solid ${COLORS.yellow}`, borderRadius: 34, padding: '26px 34px 30px', boxShadow: '8px 12px 0 rgba(0,0,0,0.35)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
          <div style={{background: COLORS.yellow, color: COLORS.navy, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 30, letterSpacing: 2, borderRadius: 12, padding: '4px 16px'}}>{label}</div>
          {episode ? <div style={{color: COLORS.yellow, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 30}}>{episode}</div> : null}
        </div>
        {lines.map((l, i) => (
          <div key={i} style={{fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 56, lineHeight: 1.12, color: COLORS.white}}>
            {l.split(' ').map((w, j) => (
              <span key={j} style={{color: accent.includes(w) ? COLORS.yellow : COLORS.white}}>
                {w}{' '}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * End card meant to be screenshotted and collected: "ALI XATOSI #N" + the mistake in two words + one example.
 * Reused for #7–#10. top = y of the card's top edge (the card is ~880 px tall).
 */
export const AliXatosiCard: React.FC<{at: number; n: number; mistake: string; wrong: string; right: string; fix: string; episode: string; top?: number}> = ({at, n, mistake, wrong, right, fix, episode, top = 480}) => {
  const {f, p} = useIn(at, {damping: 12, stiffness: 150, mass: 0.8});
  if (f < at) return null;
  const row = (ok: boolean, word: string, delay: number) => {
    const q = spring({frame: f - at - delay, fps: 30, config: {damping: 12, stiffness: 200}});
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${0.8 + 0.2 * q})`, opacity: Math.min(1, q * 2)}}>
        <MarkIcon ok={ok} size={62} />
        <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: 70, color: ok ? '#15803D' : COLORS.red, textDecoration: ok ? 'none' : `line-through 6px ${COLORS.red}`}}>{word}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top, transform: `translateY(${(1 - p) * 80}px) rotate(${(1 - p) * -4}deg)`, opacity: Math.min(1, p * 1.6)}}>
      <div style={{background: '#FFFBEB', border: `8px solid ${ink}`, borderRadius: 40, overflow: 'hidden', boxShadow: '10px 14px 0 rgba(0,0,0,0.4)'}}>
        <div style={{background: COLORS.red, borderBottom: `8px solid ${ink}`, padding: '20px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 64, color: COLORS.white, letterSpacing: 1}}>ALI XATOSI</div>
          <div style={{fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 84, color: COLORS.yellow}}>#{n}</div>
        </div>
        <div style={{padding: '30px 40px 34px', display: 'flex', flexDirection: 'column', gap: 22}}>
          <div style={{fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 70, lineHeight: 1.05, color: COLORS.navy, textTransform: 'uppercase'}}>{mistake}</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, background: COLORS.white, border: `5px solid ${ink}`, borderRadius: 24, padding: '18px 26px'}}>
            {row(false, wrong, 8)}
            {row(true, right, 16)}
          </div>
          <div style={{fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: COLORS.navy}}>
            <span style={{background: COLORS.yellow, borderRadius: 10, padding: '0 10px'}}>TO‘G‘RISI:</span> {fix}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 28, color: '#64748B', letterSpacing: 1}}>
            <span>ALI VA IELTS · {episode}</span>
            <span>SAQLAB QO‘Y</span>
          </div>
        </div>
      </div>
    </div>
  );
};
