import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {DustBurst} from '../../../components/Particles';
import {EASE, impactSquash, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {Chip, F} from './common';

const X = 540;
const Y = 1860;
const S = 1.2;

/**
 * 0:00 — cold open: frame-0 hook + badge with Ali already on screen (landing from his burst-in on frame 0); the first
 * line is the problem ("Bugun Ali… hamma ismni to‘g‘ri eshitdi! Lekin ball baribir ketdi. Nega?"), then "MANA BU ALI!".
 */
export const S1Hook: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const LAND = 0;
  const HEARD = wordAt(scene, 'l01', 5); // "to‘g‘ri"
  const MANA = scene.lines.l03.localFrom;
  const KETDI = wordAt(scene, 'l02', 3);
  const NEGA = wordAt(scene, 'l02', 4);
  const end = scene.durationInFrames;

  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.armsUpShock, armL: [150, 20], armR: [150, 20], headTilt: -4}},
      {at: LAND, v: {...POSES.fistUp, armL: [20, 40], armR: [150, 25], headTilt: -6, lookX: 0, lookY: -0.2}, dur: 4},
      {at: HEARD - 6, v: {...POSES.thumbsUp, armL: [20, 30], lookX: 0.1, lookY: 0, headTilt: 6}, dur: 5},
      {at: KETDI - 2, v: {...POSES.armsUpShock, armL: [140, 20], armR: [140, 20], lookX: 0, lookY: -0.6, headTilt: 0}, dur: 3},
      {at: NEGA - 4, v: {...POSES.shrug, lookX: 0.2, lookY: -0.3, headTilt: 10}, dur: 5},
      {at: MANA - 2, v: {...POSES.fistUp, armL: [20, 40], armR: [150, 25], headTilt: -6, lookX: 0, lookY: 0}, dur: 4},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.excited},
      {at: LAND, v: EXPRESSIONS.confident, dur: 4},
      {at: HEARD - 6, v: EXPRESSIONS.proud, dur: 5},
      {at: KETDI - 2, v: EXPRESSIONS.shocked, dur: 3},
      {at: NEGA - 4, v: mixExpression(EXPRESSIONS.blank, EXPRESSIONS.disappointed, 0.4), dur: 5},
      {at: MANA - 2, v: mixExpression(EXPRESSIONS.sheepish, EXPRESSIONS.confident, 0.5), dur: 4},
    ],
    mixExpression,
  );
  // the names he heard, each with a tick; at "ketdi" they turn into question marks
  const names = [
    {text: 'Whitfield', x: 230, y: 860, at: wordAt(scene, 'l01', 3)},
    {text: 'Pettigrew', x: 850, y: 780, at: wordAt(scene, 'l01', 4)},
    {text: 'Sarah', x: 820, y: 1000, at: HEARD},
  ];
  const turn = tween(f, [KETDI, KETDI + 6], [0, 1]);
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement focus={[540, 1250]} keys={[{f: 0, zoom: 1.08}, {f: 8, zoom: 1.0, ease: EASE.out}, {f: KETDI, zoom: 1.02}, {f: KETDI + 3, zoom: 1.1, ease: EASE.power4Out}, {f: MANA - 2, zoom: 1.1}, {f: MANA + 3, zoom: 1.2, y: 40, ease: EASE.power4Out}, {f: end, zoom: 1.22, y: 40}]} shakes={[{from: 0, duration: 8, amplitude: 10}, {from: KETDI, duration: 6, amplitude: 6}]}>
        <Stage>
          <BurstBackground id="e7s1" a="#3B82F6" b="#1E3A8A" cy={1100} />
          {names.map((n, i) => {
            const p = pop(f, n.at - 2, 30, {damping: 10, stiffness: 200});
            if (p <= 0.01) return null;
            return (
              <g key={n.text} transform={`translate(${n.x} ${n.y + Math.sin(f / 9 + i) * 10}) scale(${p}) rotate(${i % 2 ? 4 : -4})`}>
                <Chip text={turn > 0.5 ? '???' : n.text} sub={turn > 0.5 ? 'BALL QANI?' : 'ESHITDIM'} bg={turn > 0.5 ? COLORS.red : COLORS.white} fg={turn > 0.5 ? COLORS.white : COLORS.navy} size={50} />
              </g>
            );
          })}
          <AliCharacter x={X} y={Y} scale={S} squash={impactSquash(f + 3, LAND, 0.24)} pose={pose} expression={expr} handL="open" handR={f >= HEARD - 6 && f < KETDI - 2 ? 'thumbsUp' : f >= MANA - 2 ? 'fist' : 'open'} headphones shadow={1} />
          <DustBurst x={X} y={Y} at={LAND - 3} count={10} spread={320} />
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>
        <AnimatedText text={'TO‘G‘RI ESHITDI.|LEKIN XATO|YOZDI?!'} from={-14} stagger={2} entrance="slam" size={92} accentWords={['XATO', 'YOZDI?!']} accent={COLORS.yellow} rotate={-3} />
      </At>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: COLORS.red, color: COLORS.white, border: `5px solid ${COLORS.navy}`, borderRadius: 999, padding: '8px 30px', fontFamily: F, fontWeight: 900, fontSize: 36, letterSpacing: 1, transform: `rotate(2deg) scale(${pop(f, -12, 30)})`, whiteSpace: 'nowrap', boxShadow: '4px 6px 0 rgba(0,0,0,0.35)'}}>7-QISM · LISTENING</div>
      </div>
      <DuckedSfx name="impact" at={0} gainDb={-20} />
      <DuckedSfx name="swish" at={MANA - 2} gainDb={-16} />
      <DuckedSfx name="pop" at={names[0].at - 2} gainDb={-18} />
      <DuckedSfx name="glass_burst" at={KETDI} gainDb={-14} />
    </AbsoluteFill>
  );
};
