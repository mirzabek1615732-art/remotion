import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {GoldenEight, JacketIcon, LightBeams, MoneyIcon, PhoneIcon, Sparkles, WishBubble} from '../../../components/Festive';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {FestiveRoom} from './common';

const X = 540;
const Y = 1830;
const S = 1.2;

/** 0:03 — phones, money, clothes float by in wish bubbles; Ali pushes them all away; a giant golden IELTS 8.0 rises. */
export const S2Wish: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const TEL = wordAt(scene, 'l03', 1);
  const PUL = wordAt(scene, 'l03', 3);
  const KIYIM = wordAt(scene, 'l03', 6);
  const LEKIN = L.l04.localFrom;
  const ALICHI = wordAt(scene, 'l04', 1);
  const PUSH = LEKIN + 2;
  const GOLD = Math.max(ALICHI, PUSH + 14);
  const end = scene.durationInFrames;

  const bubbles = [
    {at: TEL, x: 230, y: 820, label: 'TELEFON', icon: <PhoneIcon t={f} />, popAt: PUSH + 4},
    {at: PUL, x: 850, y: 760, label: 'PUL', icon: <MoneyIcon />, popAt: PUSH + 8},
    {at: KIYIM, x: 560, y: 560, label: 'KIYIM', icon: <JacketIcon />, popAt: PUSH + 12},
  ];
  const look = f < PUL ? {x: -0.9, y: -0.6} : f < KIYIM ? {x: 0.9, y: -0.6} : f < PUSH ? {x: 0.1, y: -1} : f < GOLD ? {x: 0, y: 0.1} : {x: 0.2, y: -0.9};

  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.stand, armL: [-12, -150], armR: [-12, -150], lookX: -0.9, lookY: -0.6, headTilt: -6}},
      {at: PUL, v: {...POSES.stand, armL: [-12, -150], armR: [-12, -150], lookX: 0.9, lookY: -0.6, headTilt: 6}, dur: 6},
      {at: KIYIM, v: {...POSES.stand, armL: [-12, -150], armR: [-12, -150], lookX: 0.1, lookY: -1, headTilt: 0}, dur: 6},
      {at: PUSH - 4, v: {...POSES.stand, armL: [40, -60], armR: [40, -60], headTilt: 0, lookX: 0, lookY: 0}, dur: 4},
      {at: PUSH + 2, v: {...POSES.stand, armL: [100, 10], armR: [100, 10], bodyTilt: 0, headTilt: -10, lookX: 0, lookY: 0.1}, dur: 4},
      {at: PUSH + 8, v: {...POSES.stand, armL: [110, 0], armR: [110, 0], headTilt: 10, lookX: 0, lookY: 0.1}, dur: 4},
      {at: GOLD, v: {...POSES.armsUpShock, armL: [150, 20], armR: [150, 20], headTilt: -6, lookX: 0.2, lookY: -0.9}, dur: 6},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.suspicious},
      {at: PUL, v: mixExpression(EXPRESSIONS.suspicious, EXPRESSIONS.lazy, 0.5), dur: 6},
      {at: KIYIM, v: EXPRESSIONS.smug, dur: 6},
      {at: PUSH, v: EXPRESSIONS.confident, dur: 4},
      {at: GOLD, v: EXPRESSIONS.ecstatic, dur: 4},
    ],
    mixExpression,
  );
  const rise = tween(f, [GOLD - 4, GOLD + 14], [0, 1], EASE.back);
  const dim = tween(f, [0, 10], [0, 0.45]) * (1 - tween(f, [GOLD, GOLD + 10], [0, 0.6]));

  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement
        focus={[540, 1300]}
        keys={[{f: 0, zoom: 1.0}, {f: PUSH, zoom: 1.06, ease: EASE.inOut}, {f: GOLD, zoom: 0.98, y: 30, ease: EASE.out}, {f: end, zoom: 1.08, y: 60}]}
        shakes={[{from: GOLD + 6, duration: 8, amplitude: 8}]}
      >
        <Stage>
          <FestiveRoom t={f} id="s2" pan={-20 - f * 0.3} windowX={720} windowY={840} treeX={930} />
          <rect x={-200} y={-200} width={1480} height={2320} fill="#2E1065" opacity={dim} />
          {rise > 0 ? (
            <g transform={`translate(540 ${1520 - rise * 640})`}>
              <LightBeams t={f} intensity={Math.min(1, rise)} />
              <g transform={`scale(${0.4 + 0.6 * Math.min(1.1, rise)})`}>
                <GoldenEight t={f - GOLD} scale={1.25} />
              </g>
              <Sparkles t={f} count={12} r={420} seed="g8" color={COLORS.yellow} />
            </g>
          ) : null}
          {bubbles.map((b) => {
            const p = pop(f, b.at - 2, 30, {damping: 10, stiffness: 180});
            if (p <= 0.01) return null;
            const burst = tween(f, [b.popAt, b.popAt + 8], [0, 1]);
            const fly = tween(f, [b.popAt - 4, b.popAt], [0, 1], EASE.in);
            const dx = (b.x - X) * 0.25 * fly;
            return (
              <g key={b.label} transform={`translate(${b.x + dx} ${b.y + Math.sin(f / 9 + b.x) * 14 - fly * 30}) scale(${p})`}>
                <WishBubble r={150} pop={burst} label={b.label}>
                  {b.icon}
                </WishBubble>
              </g>
            );
          })}
          <AliCharacter x={X} y={Y} scale={S} pose={{...pose, lookX: look.x, lookY: look.y}} expression={expr} handL="open" handR="open" starEyes={f >= GOLD + 4} />
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>{f >= GOLD ? <AnimatedText text={'IELTS|8.0?!'} from={GOLD + 2} stagger={5} entrance="slam" size={150} accentWords={['8.0?!']} accent={COLORS.yellow} rotate={-3} /> : null}</At>
      {bubbles.map((b) => (
        <DuckedSfx key={b.label} name="pop" at={b.at - 2} gainDb={-18} />
      ))}
      <DuckedSfx name="bubble_pop" at={PUSH + 4} gainDb={-12} />
      <DuckedSfx name="magic_sparkle" at={GOLD - 2} gainDb={-10} />
    </AbsoluteFill>
  );
};
