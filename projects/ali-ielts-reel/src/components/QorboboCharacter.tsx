import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';

/* ------------------------------------------------------------------ *
 * QORBOBO — rigged SVG character (introduced in Episode 6, New Year).
 *
 * Original design in the series' ink-outline style: long red coat with
 * white fur trim, round fur hat, huge cloud beard, big expressive eyes.
 * Origin = between the boots, y grows downwards, ~720 units tall at
 * scale 1 (Ali is ~640). Render inside an <svg>.
 * Everything is numeric so poses and faces blend frame by frame.
 * ------------------------------------------------------------------ */

export type QorboboFace = {
  /** −1 low … 1 high */
  browRaise: number;
  /** + stern (inner ends down), − worried (inner ends up) */
  browAngle: number;
  /** 0 closed … 1 open */
  eyeOpen: number;
  eyeScale: number;
  pupilScale: number;
  /** −1 frown … 1 big smile (shown by the moustache and cheeks) */
  smile: number;
  /** 0 … 1 mouth open */
  mouthOpen: number;
  blush: number;
  sweat: number;
};

export type QorboboFaceName = 'jolly' | 'warm' | 'deadpan' | 'proud' | 'nervous' | 'scared' | 'panic' | 'dizzy';

export const QORBOBO_FACES: Record<QorboboFaceName, QorboboFace> = {
  jolly: {browRaise: 0.6, browAngle: -2, eyeOpen: 0.55, eyeScale: 1, pupilScale: 1, smile: 1, mouthOpen: 0.45, blush: 0.9, sweat: 0},
  warm: {browRaise: 0.3, browAngle: -4, eyeOpen: 0.75, eyeScale: 1, pupilScale: 1, smile: 0.6, mouthOpen: 0.1, blush: 0.6, sweat: 0},
  deadpan: {browRaise: -0.2, browAngle: 6, eyeOpen: 0.5, eyeScale: 1, pupilScale: 0.9, smile: -0.1, mouthOpen: 0, blush: 0.3, sweat: 0},
  proud: {browRaise: 0.5, browAngle: 4, eyeOpen: 0.45, eyeScale: 1, pupilScale: 1, smile: 0.9, mouthOpen: 0.05, blush: 0.8, sweat: 0},
  nervous: {browRaise: 0.7, browAngle: -14, eyeOpen: 0.95, eyeScale: 1.15, pupilScale: 0.7, smile: -0.3, mouthOpen: 0.15, blush: 0.2, sweat: 0.7},
  scared: {browRaise: 1.3, browAngle: -18, eyeOpen: 1, eyeScale: 1.4, pupilScale: 0.45, smile: -0.7, mouthOpen: 0.6, blush: 0, sweat: 1},
  panic: {browRaise: 1.5, browAngle: -22, eyeOpen: 1, eyeScale: 1.5, pupilScale: 0.38, smile: -0.9, mouthOpen: 1, blush: 0, sweat: 1},
  dizzy: {browRaise: 0.4, browAngle: -8, eyeOpen: 0.7, eyeScale: 1.05, pupilScale: 0.8, smile: 0.2, mouthOpen: 0.35, blush: 0.5, sweat: 0.2},
};

export type QorboboPose = {
  bodyTilt: number;
  bodyY: number;
  headTilt: number;
  lookX: number;
  lookY: number;
  /** [upper arm, forearm] degrees; 0 = hanging down, + = outwards / up, − = across the body */
  armL: [number, number];
  armR: [number, number];
  /** boot swing in degrees (+ forward / outward); used for steps and the run */
  legL: number;
  legR: number;
  /** extra hat tilt (wobble, knocked askew) */
  hatTilt: number;
};

export const QORBOBO_BASE: QorboboPose = {bodyTilt: 0, bodyY: 0, headTilt: 0, lookX: 0, lookY: 0, armL: [10, 10], armR: [10, 10], legL: 0, legR: 0, hatTilt: 0};

export const QORBOBO_POSES = {
  stand: QORBOBO_BASE,
  /** both hands in front at chest height: holding the gift box */
  holdBox: {...QORBOBO_BASE, armL: [-30, -95], armR: [-30, -95]} as QorboboPose,
  wave: {...QORBOBO_BASE, armR: [150, 25], armL: [10, 20], headTilt: 5} as QorboboPose,
  presentBox: {...QORBOBO_BASE, armL: [-10, -80], armR: [-10, -80], bodyTilt: -4, headTilt: 6} as QorboboPose,
  handsUp: {...QORBOBO_BASE, armL: [150, 20], armR: [150, 20]} as QorboboPose,
  /** one finger raised: the explanation */
  explain: {...QORBOBO_BASE, armR: [40, -120], armL: [12, 30], headTilt: -4} as QorboboPose,
  /** shielding himself from the essay */
  defend: {...QORBOBO_BASE, armL: [70, -110], armR: [70, -110], bodyTilt: 8, headTilt: 10} as QorboboPose,
} satisfies Record<string, QorboboPose>;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const mixQorboboFace = (a: QorboboFace, b: QorboboFace, t: number): QorboboFace => {
  const out = {...a};
  (Object.keys(a) as Array<keyof QorboboFace>).forEach((k) => {
    out[k] = lerp(a[k], b[k], t);
  });
  return out;
};

export const mixQorboboPose = (a: QorboboPose, b: QorboboPose, t: number): QorboboPose => ({
  bodyTilt: lerp(a.bodyTilt, b.bodyTilt, t),
  bodyY: lerp(a.bodyY, b.bodyY, t),
  headTilt: lerp(a.headTilt, b.headTilt, t),
  lookX: lerp(a.lookX, b.lookX, t),
  lookY: lerp(a.lookY, b.lookY, t),
  armL: [lerp(a.armL[0], b.armL[0], t), lerp(a.armL[1], b.armL[1], t)],
  armR: [lerp(a.armR[0], b.armR[0], t), lerp(a.armR[1], b.armR[1], t)],
  legL: lerp(a.legL, b.legL, t),
  legR: lerp(a.legR, b.legR, t),
  hatTilt: lerp(a.hatTilt, b.hatTilt, t),
});

/** Run cycle overlay: phase in cycles. Big cartoon strides, arms pumping, body bob. */
export const runQorbobo = (pose: QorboboPose, phase: number, amount = 1): QorboboPose => {
  const s = Math.sin(phase * Math.PI * 2);
  const c = Math.cos(phase * Math.PI * 2);
  return {
    ...pose,
    bodyY: pose.bodyY - Math.abs(c) * 22 * amount,
    bodyTilt: pose.bodyTilt,
    legL: pose.legL + s * 42 * amount,
    legR: pose.legR - s * 42 * amount,
    armL: [pose.armL[0] - s * 40 * amount, pose.armL[1] - 50 * amount],
    armR: [pose.armR[0] + s * 40 * amount, pose.armR[1] - 50 * amount],
    hatTilt: pose.hatTilt + s * 6 * amount,
  };
};

const rad = (d: number) => (d * Math.PI) / 180;
const limb = (ox: number, oy: number, a1: number, a2: number, l1: number, l2: number, side: number) => {
  const A = rad(a1 * side);
  const B = rad((a1 + a2) * side);
  const jx = ox + Math.sin(A) * l1;
  const jy = oy + Math.cos(A) * l1;
  return {jx, jy, ex: jx + Math.sin(B) * l2, ey: jy + Math.cos(B) * l2, endAngle: (a1 + a2) * side};
};

export const QORBOBO_COLORS = {
  coat: '#DC2626',
  coatShade: '#B91C1C',
  coatLight: '#EF4444',
  fur: '#F8FAFC',
  furShade: '#CBD5E1',
  beard: '#FFFFFF',
  beardShade: '#E2E8F0',
  skin: '#F2B493',
  skinShade: '#D99474',
  nose: '#F87171',
  boot: '#1F2937',
  belt: '#FACC15',
} as const;

const Q = QORBOBO_COLORS;
const INK = COLORS.ink;

/** Blink pattern independent of Ali's so the two never blink in sync. */
const autoBlink = (frame: number) => {
  const period = 97;
  const local = (frame + 41) % period;
  if (local < 3) return local / 3;
  if (local < 6) return 1 - (local - 3) / 3;
  return 0;
};

/** Mitten. Origin = wrist; angle = arm direction (deg, 0 = down). */
const Mitten: React.FC<{x: number; y: number; angle: number; side: number}> = ({x, y, angle, side}) => (
  <g transform={`translate(${x} ${y}) rotate(${-angle})`}>
    <rect x={-30} y={-14} width={60} height={22} rx={10} fill={Q.fur} stroke={INK} strokeWidth={5} />
    <path d="M -26 6 Q -30 54 0 58 Q 30 54 26 6 Z" fill={Q.coat} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M ${side * 22} 14 Q ${side * 44} 22 ${side * 36} 40 Q ${side * 30} 44 ${side * 24} 34`} fill={Q.coat} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

type Props = {
  x: number;
  y: number;
  scale?: number;
  /** squash (+) / stretch (−) around the boots */
  squash?: number;
  rotate?: number;
  /** mirror horizontally (faces/walks the other way) */
  flip?: boolean;
  pose?: QorboboPose;
  face?: QorboboFaceName | QorboboFace;
  /** 0…1 extra mouth flap while talking */
  talk?: number;
  /** 0…1 beard and moustache tremble (fear) */
  tremble?: number;
  /** hat: 'on' | 'off' (knocked off, drawn by the scene) */
  hat?: boolean;
  blink?: number;
  frozen?: boolean;
  shadow?: number;
  /** spirals instead of pupils */
  dizzyEyes?: boolean;
};

export const QorboboCharacter: React.FC<Props> = ({
  x,
  y,
  scale = 1,
  squash = 0,
  rotate = 0,
  flip = false,
  pose = QORBOBO_BASE,
  face = 'warm',
  talk = 0,
  tremble = 0,
  hat = true,
  blink,
  frozen = false,
  shadow = 1,
  dizzyEyes = false,
}) => {
  const frame = useCurrentFrame();
  const uid = `qb${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const e = typeof face === 'string' ? QORBOBO_FACES[face] : face;
  const breath = frozen ? 0 : Math.sin(frame / 15) * 2.5;
  const blinkAmt = blink ?? (frozen ? 0 : autoBlink(frame));
  const lid = 1 - e.eyeOpen * (1 - blinkAmt);
  const shake = frozen ? 0 : tremble;
  const tr = (k: number) => Math.sin(frame * 2.7 + k) * 4 * shake;
  const sx = (1 + squash * 0.5) * (flip ? -1 : 1);
  const sy = 1 - squash;
  const mouth = Math.min(1, e.mouthOpen + talk);

  const armLeft = limb(-112, -410, pose.armL[0], pose.armL[1], 118, 104, -1);
  const armRight = limb(112, -410, pose.armR[0], pose.armR[1], 118, 104, 1);

  const Eye = ({side}: {side: number}) => {
    const cx = side * 36;
    const cy = -560;
    const rx = 21 * e.eyeScale;
    const ry = 25 * e.eyeScale;
    return (
      <g>
        <clipPath id={`${uid}-e${side}`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
        </clipPath>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={COLORS.white} />
        <g clipPath={`url(#${uid}-e${side})`}>
          {dizzyEyes ? (
            <path d={`M ${cx} ${cy} m -2 0 a 4 4 0 1 1 6 2 a 9 9 0 1 1 -12 -6 a 14 14 0 1 1 18 10`} stroke={INK} strokeWidth={4} fill="none" transform={`rotate(${frame * 25} ${cx} ${cy})`} />
          ) : (
            <>
              <circle cx={cx + pose.lookX * 9} cy={cy + pose.lookY * 9 + 2} r={12 * e.pupilScale} fill={INK} />
              <circle cx={cx + pose.lookX * 9 + 4} cy={cy + pose.lookY * 9 - 3} r={4 * Math.max(0.6, e.pupilScale)} fill={COLORS.white} />
            </>
          )}
          <rect x={cx - rx - 2} y={cy - ry - 2} width={rx * 2 + 4} height={(ry * 2 + 4) * lid} fill={Q.skin} />
        </g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={4} />
        {lid > 0.06 ? <line x1={cx - rx + 2} x2={cx + rx - 2} y1={cy - ry + ry * 2 * lid} y2={cy - ry + ry * 2 * lid} stroke={INK} strokeWidth={5} strokeLinecap="round" /> : null}
      </g>
    );
  };

  // bushy white eyebrows
  const brow = (side: number) => {
    const bx = side * 38;
    const by = -604 - e.browRaise * 14 + (1 - e.eyeScale) * 14;
    const inner = e.browAngle * 0.6;
    return (
      <path
        key={side}
        d={`M ${bx + side * 34} ${by - inner * 0.3 + 6} Q ${bx + side * 8} ${by - 18 - inner * 0.2} ${bx - side * 26} ${by + inner} Q ${bx} ${by + 8} ${bx + side * 34} ${by - inner * 0.3 + 6} Z`}
        fill={Q.beard}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    );
  };

  // the cloud beard: lumpy outline, trembles when scared
  const beardPath = () => {
    const pts: string[] = [];
    const n = 11;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * (i / n);
      const r = 150 + (i % 2 ? 18 : 0);
      const bx = -Math.cos(a) * 118 + tr(i);
      const by = -505 + Math.sin(a) * r * 1.05 + tr(i + 3) * 0.6;
      pts.push(`${bx.toFixed(1)} ${by.toFixed(1)}`);
    }
    return `M -112 -540 Q -132 -520 ${pts[0]} ${pts
      .slice(1)
      .map((p, i) => `Q ${pts[i].split(' ')[0]} ${Number(pts[i].split(' ')[1]) + 30} ${p}`)
      .join(' ')} Q 132 -520 112 -540 Q 0 -470 -112 -540 Z`;
  };

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale * sx} ${scale * sy})`}>
      {shadow > 0 ? <ellipse cx={0} cy={6} rx={150 * shadow} ry={24 * shadow} fill="#000" opacity={0.22} /> : null}

      {/* ---------------- boots (swing from under the coat) */}
      {[
        {side: -1, a: pose.legL},
        {side: 1, a: pose.legR},
      ].map(({side, a}) => (
        <g key={side} transform={`translate(${side * 48} -70) rotate(${-a * side * 0.6 * side})`}>
          <rect x={-22} y={0} width={44} height={60} fill={Q.coatShade} stroke={INK} strokeWidth={5} />
          <path d={`M -30 40 L 30 40 L ${30 + side * 34} 66 Q ${30 + side * 40} 80 ${20 + side * 30} 80 L -30 80 Z`} fill={Q.boot} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      ))}

      <g transform={`translate(0 ${breath * 0.4 + pose.bodyY}) rotate(${pose.bodyTilt} 0 -60)`}>
        {/* ---------------- coat */}
        <path d="M -118 -420 Q -150 -250 -178 -60 Q -100 -36 0 -36 Q 100 -36 178 -60 Q 150 -250 118 -420 Q 0 -462 -118 -420 Z" fill={Q.coat} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 40 -440 Q 90 -260 100 -60" stroke={Q.coatShade} strokeWidth={26} fill="none" opacity={0.55} />
        <path d="M -70 -420 Q -100 -280 -120 -120" stroke={Q.coatLight} strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
        {/* fur: hem, front placket */}
        <path d="M -184 -66 Q -100 -40 0 -40 Q 100 -40 184 -66 Q 190 -30 178 -18 Q 100 -2 0 -2 Q -100 -2 -178 -18 Q -190 -30 -184 -66 Z" fill={Q.fur} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -16 -330 L 16 -330 L 22 -40 L -22 -40 Z" fill={Q.fur} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* belt */}
        <path d="M -142 -238 Q 0 -212 142 -238 L 146 -206 Q 0 -180 -146 -206 Z" fill={Q.belt} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 30 -206 L 20 -150 M 44 -206 L 54 -156" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M 30 -206 L 20 -150 M 44 -206 L 54 -156" stroke={Q.belt} strokeWidth={2} strokeLinecap="round" />
        {/* snowflake embroidery on the hem */}
        {[-110, 110].map((sxp) => (
          <g key={sxp} transform={`translate(${sxp} -110)`} stroke={Q.fur} strokeWidth={5} strokeLinecap="round">
            <path d="M -16 0 L 16 0 M -8 -14 L 8 14 M -8 14 L 8 -14" />
          </g>
        ))}

        {/* ---------------- head */}
        <g transform={`rotate(${pose.headTilt} 0 -470)`}>
          {/* ears */}
          <ellipse cx={-92} cy={-560} rx={16} ry={22} fill={Q.skin} stroke={INK} strokeWidth={4} />
          <ellipse cx={92} cy={-560} rx={16} ry={22} fill={Q.skin} stroke={INK} strokeWidth={4} />
          <path d="M -88 -540 Q -96 -640 0 -650 Q 96 -640 88 -540 Q 86 -470 0 -456 Q -86 -470 -88 -540 Z" fill={Q.skin} stroke={INK} strokeWidth={6} />
          {/* cheeks */}
          <circle cx={-58} cy={-522} r={22} fill={COLORS.red} opacity={0.25 + 0.35 * e.blush} />
          <circle cx={58} cy={-522} r={22} fill={COLORS.red} opacity={0.25 + 0.35 * e.blush} />
          <Eye side={-1} />
          <Eye side={1} />
          {brow(-1)}
          {brow(1)}
          {/* beard (in front of the coat top, behind the nose) */}
          <path d={beardPath()} fill={Q.beard} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M -60 ${-420 + tr(2)} Q -40 -380 -66 -350 M 0 ${-400 + tr(4)} Q 16 -360 -4 -330 M 62 ${-420 + tr(6)} Q 44 -380 70 -352`} stroke={Q.beardShade} strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* mouth (dark opening under the moustache) */}
          {mouth > 0.04 ? <ellipse cx={0} cy={-478 + mouth * 8} rx={26 + mouth * 6} ry={6 + mouth * 22} fill="#7F1D1D" stroke={INK} strokeWidth={4} /> : null}
          {/* moustache: curls up with a smile, droops with a frown */}
          {[-1, 1].map((side) => (
            <path
              key={side}
              d={`M 0 -500 Q ${side * 30} ${-518 + tr(side)} ${side * 62} ${-500 - e.smile * 10 + tr(side + 1)} Q ${side * 86} ${-486 - e.smile * 26} ${side * 92} ${-492 - e.smile * 30 + tr(side)} Q ${side * 80} ${-466 - e.smile * 8} ${side * 50} ${-472 + tr(side + 2)} Q ${side * 22} ${-478} 0 -490 Z`}
              fill={Q.beard}
              stroke={INK}
              strokeWidth={5}
              strokeLinejoin="round"
            />
          ))}
          {/* nose */}
          <ellipse cx={0} cy={-520} rx={22} ry={18} fill={Q.nose} stroke={INK} strokeWidth={5} />
          <circle cx={-7} cy={-526} r={6} fill="#FECACA" />
          {/* sweat */}
          {e.sweat > 0.05 ? (
            <g opacity={e.sweat}>
              <path d="M 96 -620 Q 110 -594 100 -584 Q 88 -590 96 -620 Z" fill="#7DD3FC" stroke={INK} strokeWidth={3} />
              <path d="M -100 -600 Q -88 -578 -96 -570 Q -108 -576 -100 -600 Z" fill="#7DD3FC" stroke={INK} strokeWidth={3} />
            </g>
          ) : null}
          {/* hat */}
          {hat ? (
            <g transform={`rotate(${pose.hatTilt} 0 -640)`}>
              <path d="M -96 -640 Q -100 -760 0 -772 Q 100 -760 96 -640 Z" fill={Q.coat} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <path d="M 30 -760 Q 70 -720 72 -650" stroke={Q.coatShade} strokeWidth={18} fill="none" opacity={0.5} />
              <rect x={-110} y={-668} width={220} height={52} rx={26} fill={Q.fur} stroke={INK} strokeWidth={6} />
              <path d="M -80 -642 Q -60 -652 -40 -642 M 20 -644 Q 40 -654 60 -644" stroke={Q.furShade} strokeWidth={5} fill="none" strokeLinecap="round" />
              {/* snowflake badge */}
              <g transform="translate(0 -712)" stroke={Q.fur} strokeWidth={6} strokeLinecap="round">
                <path d="M -18 0 L 18 0 M -9 -16 L 9 16 M -9 16 L 9 -16" />
              </g>
            </g>
          ) : null}
        </g>

        {/* ---------------- arms (coat sleeves + mittens) */}
        {[
          {a: armLeft, side: -1},
          {a: armRight, side: 1},
        ].map(({a, side}) => (
          <g key={side}>
            <path d={`M ${side * 112} -410 L ${a.jx} ${a.jy} L ${a.ex} ${a.ey}`} stroke={INK} strokeWidth={60} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M ${side * 112} -410 L ${a.jx} ${a.jy} L ${a.ex} ${a.ey}`} stroke={Q.coat} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Mitten x={a.ex + Math.sin(rad(a.endAngle)) * 6} y={a.ey + Math.cos(rad(a.endAngle)) * 6} angle={a.endAngle} side={side} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** Qorbobo's hat on its own (when it flies off during the escape). Origin = hat brim centre. */
export const QorboboHat: React.FC<{x: number; y: number; rotate?: number; scale?: number}> = ({x, y, rotate = 0, scale = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M -96 0 Q -100 -120 0 -132 Q 100 -120 96 0 Z" fill={Q.coat} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-110} y={-28} width={220} height={52} rx={26} fill={Q.fur} stroke={INK} strokeWidth={6} />
  </g>
);
