import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {CameraMovement} from '../../../components/CameraMovement';
import {Confetti} from '../../../components/Particles';
import {Desk} from '../../../components/Props';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {SpotlightRoom} from '../../ep04/scenes/S2Begins';
import {EssaySheet, F, talkAmount, WordCounter} from './common';

/** 0:17 — practice with the plan: four labelled paragraphs fill in, the counter lands on 260 (green); "Vaqtida!" — 40 minutes. */
export const S5Improve: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const SOZ = wordAt(scene, 'a03', 1);
  const VAQT = wordAt(scene, 'a03', 2);
  const end = scene.durationInFrames;
  const fill = tween(f, [0, SOZ], [0.35, 1], (t) => t);
  const n = tween(f, [0, SOZ], [120, 260], EASE.out);
  const card = pop(f, VAQT - 2, 30, {damping: 11, stiffness: 190});
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: -0.7, headTilt: 4}},
      {at: SOZ - 4, v: {...POSES.fistUp, armL: [20, 40], armR: [150, 25], lookX: 0, lookY: -0.3, headTilt: -4}, dur: 4},
      {at: VAQT, v: {...POSES.thumbsUp, armL: [150, 20], lookX: 0, lookY: 0, headTilt: 6}, dur: 4},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.focused},
      {at: SOZ - 4, v: EXPRESSIONS.confident, dur: 4},
      {at: VAQT, v: mixExpression(EXPRESSIONS.proud, EXPRESSIONS.ecstatic, 0.6), dur: 5},
    ],
    mixExpression,
  );
  const writing = f < SOZ - 4;
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement focus={[540, 900]} keys={[{f: 0, zoom: 1.06}, {f: 12, zoom: 1.0, ease: EASE.out}, {f: end, zoom: 1.02}]}>
        <Stage>
          <SpotlightRoom light={1} />
          <g transform="translate(380 900) scale(0.74) rotate(-3)">
            <EssaySheet id="imp" mode="four" h={830} fill={fill} />
          </g>
          <g transform={`translate(830 ${760}) rotate(4) scale(${0.74 * (1 + 0.14 * Math.max(0, 1 - Math.abs(f - SOZ) / 6))})`}>
            <WordCounter n={n} tone={f >= SOZ - 1 ? 'good' : 'neutral'} />
          </g>
          <AliCharacter x={540} y={1860} scale={1.22} pose={pose} expression={expr} handL="open" handR={writing ? 'fist' : f >= VAQT ? 'thumbsUp' : 'fist'} itemL={writing ? 'pen' : 'none'} talk={talkAmount(f, [L.a03])} shadow={0} />
          <Desk x={540} y={1420} width={980} toFloor />
        </Stage>
      </CameraMovement>
      <Confetti at={VAQT} count={50} />
      {card > 0.01 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 236, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `scale(${card}) rotate(-2deg)`, display: 'flex', alignItems: 'center', gap: 22, background: COLORS.white, border: `7px solid ${COLORS.ink}`, borderRadius: 30, padding: '14px 30px', boxShadow: '7px 10px 0 rgba(0,0,0,0.35)'}}>
            <svg width={92} height={92} viewBox="-50 -50 100 100">
              <circle r={44} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={7} />
              <line x1={0} y1={0} x2={0} y2={-28} stroke={COLORS.ink} strokeWidth={7} strokeLinecap="round" />
              <line x1={0} y1={0} x2={20} y2={8} stroke={COLORS.ink} strokeWidth={7} strokeLinecap="round" />
            </svg>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              <div style={{fontFamily: F, fontWeight: 900, fontSize: 60, color: COLORS.green, lineHeight: 1}}>260 SO‘Z</div>
              <div style={{fontFamily: F, fontWeight: 900, fontSize: 36, color: COLORS.navy}}>4 PARAGRAF · 40 DAQIQA</div>
            </div>
          </div>
        </div>
      ) : null}
      <DuckedSfx name="pencil_scribble" at={0} gainDb={-20} />
      <DuckedSfx name="correct" at={SOZ - 2} gainDb={-12} />
      <DuckedSfx name="success" at={VAQT} gainDb={-14} />
    </AbsoluteFill>
  );
};
