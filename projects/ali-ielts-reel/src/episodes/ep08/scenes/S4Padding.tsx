import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {CameraMovement} from '../../../components/CameraMovement';
import {Desk} from '../../../components/Props';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {SpotlightRoom} from '../../ep04/scenes/S2Begins';
import {Chip, EssaySheet, Magnifier, talkAmount, WordCounter} from './common';

/**
 * 0:14 — Ali's shortcut: "Very, very, very, very…" — the page fills with "very", the counter races to 250.
 * "Takrorlama!" — the examiner's magnifier swoops in, the run of "very" is circled, the counter drops back.
 */
export const S4Padding: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const V0 = wordAt(scene, 'a02', 0);
  const V3 = wordAt(scene, 'a02', 3);
  const TAK = L.t03.localFrom;
  const EXAM = wordAt(scene, 't03', 1);
  const end = scene.durationInFrames;
  const fill = tween(f, [0, TAK - 2], [0.2, 1], (t) => t);
  const fake = tween(f, [V0, TAK - 4], [190, 250], (t) => t);
  const caught = f >= TAK;
  const n = caught ? tween(f, [EXAM, EXAM + 14], [250, 190], EASE.out) : fake;
  const glass = pop(f, TAK - 4, 30, {damping: 11, stiffness: 170});
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: -0.7, headTilt: 4}},
      {at: V3 + 2, v: {...POSES.fistUp, armL: [20, 40], armR: [150, 25], lookX: 0.3, lookY: -0.4, headTilt: -6}, dur: 4},
      {at: TAK, v: {...POSES.armsUpShock, armL: [140, 20], armR: [140, 20], lookX: 0, lookY: -0.7, headTilt: 0}, dur: 3},
      {at: EXAM + 4, v: {...POSES.stand, armL: [60, 70], armR: [60, 70], lookX: -0.4, lookY: -0.6, headTilt: -8}, dur: 6},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: mixExpression(EXPRESSIONS.focused, EXPRESSIONS.panic, 0.4)},
      {at: V3 + 2, v: EXPRESSIONS.smug, dur: 4},
      {at: TAK, v: EXPRESSIONS.panic, dur: 3},
      {at: EXAM + 4, v: EXPRESSIONS.embarrassed, dur: 6},
    ],
    mixExpression,
  );
  const writing = f < V3 + 2;
  const jitter = writing ? Math.sin(f * 2.3) * 4 : 0;
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement focus={[540, 820]} keys={[{f: 0, zoom: 1.0}, {f: TAK - 2, zoom: 1.04}, {f: TAK + 4, zoom: 1.14, ease: EASE.power4Out}, {f: end, zoom: 1.16}]} shakes={[{from: 0, duration: V3, amplitude: 3}]}>
        <Stage>
          <SpotlightRoom light={1} />
          <g transform={`translate(${480 + jitter} 800) scale(0.92) rotate(-2)`}>
            <EssaySheet id="pad" mode="very" fill={fill} mark={tween(f, [EXAM - 4, EXAM + 6], [0, 1], EASE.out)} />
          </g>
          <g transform={`translate(860 ${330}) rotate(${caught ? 5 : -3}) scale(0.72)`}>
            <WordCounter n={n} tone={caught ? 'bad' : n >= 249.5 ? 'good' : 'neutral'} />
          </g>
          {glass > 0.01 ? (
            <g transform={`translate(${460 + (1 - glass) * 700} ${930 - (1 - glass) * 300}) rotate(${(1 - glass) * 40}) scale(${glass})`}>
              <Magnifier r={170} look={Math.sin(f / 5) * 0.6} />
            </g>
          ) : null}
          {f >= EXAM - 2 ? (
            <g transform={`translate(780 ${1230}) scale(${pop(f, EXAM - 2, 30, {damping: 9, stiffness: 240})}) rotate(-5)`}>
              <Chip text="TAKRORLASH" sub="BALL BERMAYDI" bg={COLORS.red} fg={COLORS.white} size={46} />
            </g>
          ) : null}
          <AliCharacter x={540} y={1860} scale={1.22} pose={pose} expression={expr} handL="open" handR={writing ? 'fist' : 'open'} itemL={writing ? 'pen' : 'none'} talk={talkAmount(f, [L.a02])} shadow={0} />
          <Desk x={540} y={1420} width={980} toFloor />
        </Stage>
      </CameraMovement>
      <DuckedSfx name="typing" at={0} gainDb={-18} />
      <DuckedSfx name="clock_spin" at={V0} gainDb={-20} />
      <DuckedSfx name="whoosh" at={TAK - 4} gainDb={-14} />
      <DuckedSfx name="wrong_buzzer" at={TAK} gainDb={-12} />
      <DuckedSfx name="slide_down" at={EXAM} gainDb={-16} />
    </AbsoluteFill>
  );
};
