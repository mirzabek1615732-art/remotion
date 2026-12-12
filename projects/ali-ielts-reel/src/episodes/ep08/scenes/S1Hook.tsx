import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {DustBurst} from '../../../components/Particles';
import {Desk} from '../../../components/Props';
import {EASE, impactSquash, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {SpotlightRoom} from '../../ep04/scenes/S2Begins';
import {Chip, EssaySheet, F, WordCounter} from './common';

export const ALI = {x: 540, y: 1880, s: 1.15};
export const SHEET = {x: 300, y: 930, s: 0.62};
export const COUNTER = {x: 790, y: 860};

/**
 * 0:00 — cold open: Ali scribbles on frame 0 with the counter running; "190" — he slams the pen down, proud ("tugatdi")…
 * "ball tushdi!" — the counter turns red, "-BALL" drops and Ali tips backwards off his chair. Then "MANA BU ALI!".
 */
export const S1Hook: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const N190 = wordAt(scene, 'l01', 2);
  const DONE = wordAt(scene, 'l01', 4);
  const BALL = wordAt(scene, 'l01', 6);
  const FALL = wordAt(scene, 'l01', 7);
  const MANA = scene.lines.l02.localFrom;
  const end = scene.durationInFrames;

  const count = tween(f, [0, N190], [118, 190], EASE.out);
  const bad = f >= BALL - 2;
  const fall = tween(f, [FALL - 2, FALL + 8], [0, 1], EASE.in);
  const getUp = tween(f, [MANA - 6, MANA + 4], [0, 1], EASE.out);
  const tip = -34 * fall * (1 - getUp);
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: -0.4, lookY: -0.7, headTilt: 4}},
      {at: DONE - 4, v: {...POSES.fistUp, armL: [20, 40], armR: [150, 25], lookX: 0, lookY: -0.2, headTilt: -8}, dur: 4},
      {at: BALL - 2, v: {...POSES.stand, armL: [30, 30], armR: [30, 30], lookX: 0.8, lookY: -0.4, headTilt: 6}, dur: 4},
      {at: FALL - 2, v: {...POSES.armsUpShock, armL: [150, 20], armR: [150, 20], lookX: 0, lookY: -0.6, headTilt: -10}, dur: 3},
      {at: MANA - 4, v: {...POSES.thumbsUp, armL: [20, 30], lookX: 0, lookY: 0, headTilt: 8}, dur: 5},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.focused},
      {at: DONE - 4, v: EXPRESSIONS.smug, dur: 4},
      {at: BALL - 2, v: mixExpression(EXPRESSIONS.smug, EXPRESSIONS.blank, 0.7), dur: 3},
      {at: FALL - 2, v: EXPRESSIONS.devastated, dur: 3},
      {at: MANA - 4, v: mixExpression(EXPRESSIONS.sheepish, EXPRESSIONS.embarrassed, 0.4), dur: 5},
    ],
    mixExpression,
  );
  const pen = f < DONE - 4;
  const drop = pop(f, BALL - 2, 30, {damping: 9, stiffness: 220});
  const done = pop(f, DONE - 2, 30, {damping: 9, stiffness: 240});
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement
        focus={[540, 1300]}
        keys={[{f: 0, zoom: 1.1}, {f: 8, zoom: 1.0, ease: EASE.out}, {f: FALL, zoom: 1.02}, {f: FALL + 3, zoom: 1.12, ease: EASE.power4Out}, {f: MANA - 2, zoom: 1.1}, {f: MANA + 3, zoom: 1.2, y: 60, ease: EASE.power4Out}, {f: end, zoom: 1.22, y: 60}]}
        shakes={[{from: 0, duration: 6, amplitude: 8}, {from: FALL + 4, duration: 8, amplitude: 14}]}
      >
        <Stage>
          <SpotlightRoom light={1} />
          {/* the essay: grows while he scribbles */}
          <g transform={`translate(${SHEET.x} ${SHEET.y + Math.sin(f / 10) * 5}) scale(${SHEET.s}) rotate(-6)`}>
            <EssaySheet id="h1" mode="short" fill={tween(f, [0, N190], [0.55, 1])} />
          </g>
          <g transform={`translate(${COUNTER.x} ${COUNTER.y}) rotate(${bad ? 4 : -3}) scale(${1 + 0.12 * Math.max(0, 1 - Math.abs(f - N190) / 6)})`}>
            <WordCounter n={count} tone={bad ? 'bad' : 'neutral'} flash={bad ? Math.max(0, 1 - (f - BALL + 2) / 8) : 0} />
          </g>
          {/* "TAYYOR!" — his own little victory sticker */}
          {f >= DONE - 2 && f < BALL - 2 ? (
            <g transform={`translate(800 1090) scale(${done}) rotate(-8)`}>
              <Chip text="TAYYOR!" bg={COLORS.green} fg={COLORS.white} size={56} />
            </g>
          ) : null}
          {/* the score drops in from above */}
          {f >= BALL - 2 ? (
            <g transform={`translate(800 ${1080 + (1 - drop) * -260}) rotate(6)`}>
              <Chip text="BALL ↓" sub="60 SO‘Z KAM" bg={COLORS.red} fg={COLORS.white} size={60} />
            </g>
          ) : null}
          <AliCharacter x={ALI.x} y={ALI.y} scale={ALI.s} rotate={tip} squash={impactSquash(f, FALL + 8, 0.22)} pose={pose} expression={expr} handL="open" handR={pen ? 'fist' : f >= MANA - 4 ? 'thumbsUp' : 'open'} itemL={pen ? 'pen' : 'none'} shadow={1} />
          <Desk x={540} y={1440} width={980} toFloor />
          <DustBurst x={360} y={1440} at={FALL + 6} count={12} spread={340} />
          {/* the pen flies off when he slams it down */}
          {f >= DONE - 4 && f < DONE + 20 ? (
            <g transform={`translate(${620 + (f - DONE + 4) * 14} ${1320 - (f - DONE + 4) * 20 + (f - DONE + 4) ** 2 * 1.6}) rotate(${(f - DONE) * 30})`}>
              <rect x={-60} y={-9} width={120} height={18} rx={9} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={5} />
              <path d="M 60 -9 L 84 0 L 60 9 Z" fill={COLORS.ink} />
            </g>
          ) : null}
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>
        <AnimatedText text={'190 SO‘Z?!|BALL TUSHDI!'} from={-14} stagger={2} entrance="slam" size={104} accentWords={['190', 'TUSHDI!']} accent={COLORS.yellow} rotate={-3} />
      </At>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: COLORS.red, color: COLORS.white, border: `5px solid ${COLORS.navy}`, borderRadius: 999, padding: '8px 30px', fontFamily: F, fontWeight: 900, fontSize: 36, letterSpacing: 1, transform: `rotate(2deg) scale(${pop(f, -12, 30)})`, whiteSpace: 'nowrap', boxShadow: '4px 6px 0 rgba(0,0,0,0.35)'}}>8-QISM · WRITING</div>
      </div>
      <DuckedSfx name="pencil_scribble" at={0} gainDb={-16} />
      <DuckedSfx name="ding" at={N190 - 1} gainDb={-16} />
      <DuckedSfx name="pop" at={DONE - 2} gainDb={-14} />
      <DuckedSfx name="wrong_buzzer" at={BALL - 2} gainDb={-14} />
      <DuckedSfx name="slide_down" at={FALL - 2} gainDb={-14} />
      <DuckedSfx name="impact" at={FALL + 6} gainDb={-12} />
      <DuckedSfx name="swish" at={MANA - 2} gainDb={-16} />
    </AbsoluteFill>
  );
};
