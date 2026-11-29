import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {Envelope, GiftBox, NightSky, Snowfall, Sparkles} from '../../../components/Festive';
import {DustBurst} from '../../../components/Particles';
import {Desk, Lamp} from '../../../components/Props';
import {mixQorboboFace, mixQorboboPose, QORBOBO_FACES, QORBOBO_POSES, QorboboCharacter, type QorboboFace, type QorboboPose} from '../../../components/QorboboCharacter';
import {EASE, impactSquash, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {FestiveRoom} from './common';

const WIN = {x: 720, y: 760};
const QX = 700;
const QY = 1830;
const QS = 1.12;

/**
 * 0:20 — the envelope crosses the snowy night sky; back in the room: THUMP, Qorbobo's face squashed on the glass,
 * the window bursts open, he tumbles in, gets up proudly with a glowing gift box. Camera pushes in on the box.
 */
export const S4Arrive: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const CUT = 24;
  const BUMP = CUT + 10;
  const KELDI = L.l08.localFrom;
  const OPEN = KELDI - 2;
  const LAND = KELDI + 16;
  const UP = LAND + 14;
  const PRESENT = UP + 10;
  const end = scene.durationInFrames;

  if (f < CUT) {
    // ---------------- the envelope crosses the night sky
    const p = tween(f, [0, CUT], [0, 1], EASE.inOut);
    return (
      <AbsoluteFill style={{background: COLORS.navy}}>
        <CameraMovement focus={[540, 960]} keys={[{f: 0, zoom: 1.08}, {f: CUT, zoom: 1.0}]}>
          <Stage>
            <NightSky t={f + 40} id="s4n" />
            <Snowfall t={f + 120} count={60} seed="s4n" speed={1.4} wind={2} />
            <g transform={`translate(${-80 + p * 900} ${1500 - p * 1080 + Math.sin(p * Math.PI) * -160}) rotate(${-20 + p * 30}) scale(${1.1 - p * 0.75})`}>
              <Sparkles t={f} count={10} r={240} seed="s4e" color={COLORS.yellow} />
              <Envelope glow={1} />
            </g>
          </Stage>
        </CameraMovement>
      </AbsoluteFill>
    );
  }

  // ---------------- in the room
  const open = tween(f, [OPEN, OPEN + 6], [0, 1], EASE.out);
  // the face on the glass: slams in, holds squashed, slides down and out of view
  const faceIn = tween(f, [BUMP - 3, BUMP], [0, 1], EASE.in);
  const slide = tween(f, [BUMP + 10, OPEN - 2], [0, 1], EASE.in);
  const showFace = f >= BUMP - 3 && f < OPEN;

  // tumble: from the window opening, a clumsy dive and a roll onto the floor
  const tumble = tween(f, [OPEN, LAND], [0, 1], EASE.in);
  const qx = f < LAND ? WIN.x + (QX - WIN.x) * tumble : QX;
  const qy = f < LAND ? WIN.y + 260 + (QY - WIN.y - 260) * tumble - Math.sin(tumble * Math.PI) * 180 : QY;
  const qrot = f < LAND ? -70 + tumble * 430 : f < UP ? 360 + Math.sin((f - LAND) / 2) * 3 : 360;
  const sit = f >= LAND && f < UP; // sitting dazed on the floor
  const qpose = track<QorboboPose>(
    f,
    [
      {at: 0, v: {...QORBOBO_POSES.handsUp, hatTilt: 20}},
      {at: LAND, v: {...QORBOBO_POSES.holdBox, bodyY: 90, hatTilt: 28, headTilt: -10, lookX: 0.4, lookY: -0.3}, dur: 3},
      {at: UP, v: {...QORBOBO_POSES.holdBox, hatTilt: 18, headTilt: 4, lookX: -0.6, lookY: 0}, dur: 6},
      {at: PRESENT, v: {...QORBOBO_POSES.presentBox, hatTilt: 6, headTilt: 6, lookX: -0.8, lookY: 0.1}, dur: 6},
    ],
    mixQorboboPose,
  );
  const qface = track<QorboboFace>(
    f,
    [
      {at: 0, v: QORBOBO_FACES.scared},
      {at: LAND, v: QORBOBO_FACES.dizzy, dur: 2},
      {at: UP, v: mixQorboboFace(QORBOBO_FACES.dizzy, QORBOBO_FACES.warm, 0.6), dur: 6},
      {at: PRESENT, v: QORBOBO_FACES.jolly, dur: 6},
    ],
    mixQorboboFace,
  );
  const aliPose = track<Pose>(
    f,
    [
      {at: CUT, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0.8, lookY: -0.5, headTilt: 6}},
      {at: BUMP, v: {...POSES.writing, armL: [130, 30], armR: [130, 30], lookX: 1, lookY: -0.6, headTilt: -6}, dur: 3},
      {at: OPEN, v: {...POSES.writing, armL: [150, 20], armR: [150, 20], lookX: 1, lookY: -0.2, headTilt: -8}, dur: 3},
      {at: PRESENT, v: {...POSES.writing, armL: [20, 40], armR: [20, 40], lookX: 1, lookY: 0, headTilt: 6}, dur: 8},
    ],
    mixPose,
  );
  const aliExpr = track<Expression>(
    f,
    [
      {at: CUT, v: mixExpression(EXPRESSIONS.neutral, EXPRESSIONS.idea, 0.4)},
      {at: BUMP, v: EXPRESSIONS.shocked, dur: 2},
      {at: OPEN, v: EXPRESSIONS.panic, dur: 3},
      {at: PRESENT, v: EXPRESSIONS.blank, dur: 6},
    ],
    mixExpression,
  );
  const boxGlow = f >= UP ? 0.6 + 0.4 * Math.sin(f / 4) : 0.4;
  const swirl = tween(f, [OPEN, OPEN + 30], [1, 0]);
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement
        focus={[QX, QY - 330 * QS]}
        keys={[
          {f: CUT, zoom: 1.0},
          {f: BUMP, zoom: 1.0},
          {f: BUMP + 2, zoom: 1.1, ease: EASE.power4Out},
          {f: OPEN, zoom: 1.0, ease: EASE.out},
          {f: PRESENT, zoom: 1.0},
          {f: end, zoom: 1.55, y: 120, ease: EASE.inOut},
        ]}
        shakes={[
          {from: BUMP, duration: 10, amplitude: 14},
          {from: LAND, duration: 8, amplitude: 12},
        ]}
      >
        <Stage>
          <FestiveRoom
            t={f}
            id="s4"
            pan={-30}
            windowX={WIN.x}
            windowY={WIN.y}
            windowOpen={open}
            treeX={140}
            treeScale={0.8}
            windowChildren={
              showFace ? (
                // Qorbobo's face pressed against the glass (seen from inside)
                <g transform={`translate(-20 ${-60 + slide * 460}) scale(${1.25 * faceIn + 0.01} ${(0.9 + 0.1 * (1 - faceIn)) * 1.25})`}>
                  <QorboboCharacter x={0} y={560} scale={1} face={QORBOBO_FACES.scared} pose={{...QORBOBO_POSES.handsUp, lookX: -0.3, lookY: 0.2}} shadow={0} frozen />
                  <ellipse cx={0} cy={-6} rx={46} ry={26} fill={COLORS.white} opacity={0.35} />
                </g>
              ) : null
            }
          />
          {/* snow falling off the sill on the bump */}
          {f >= BUMP && f < BUMP + 24
            ? Array.from({length: 10}).map((_, i) => (
                <circle key={i} cx={WIN.x - 250 + i * 50} cy={WIN.y + 300 + (f - BUMP) ** 2 * 0.9 + (i % 3) * 10} r={10 + (i % 3) * 4} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3} />
              ))
            : null}
          <Lamp x={110} y={1380} on={1} />
          <AliCharacter x={300} y={1830 - (f >= BUMP && f < BUMP + 8 ? Math.sin(((f - BUMP) / 8) * Math.PI) * 60 : 0)} scale={1.1} pose={aliPose} expression={aliExpr} handL="open" handR="open" shadow={0} />
          <Desk x={250} y={1420} width={620} toFloor />
          {/* Qorbobo + box move as one */}
          {f >= OPEN ? (
            <g transform={`translate(${qx} ${qy}) rotate(${qrot} 0 ${-300 * QS})`}>
              <QorboboCharacter x={0} y={0} scale={QS} squash={impactSquash(f, LAND, 0.24) + impactSquash(f, UP, 0.12)} pose={sit ? {...qpose, legL: 40, legR: 40} : qpose} face={qface} dizzyEyes={sit} shadow={f >= LAND ? 1 : 0} />
              <g transform={`translate(0 ${(-250 + qpose.bodyY * 0.9) * QS}) scale(${0.72 * QS})`}>
                <GiftBox id="s4box" glow={boxGlow} shake={f < PRESENT ? 0 : 0.6} t={f} />
              </g>
            </g>
          ) : null}
          {f >= LAND ? <DustBurst x={QX} y={QY} at={LAND} count={12} spread={360} /> : null}
          {f >= PRESENT ? (
            <g transform={`translate(${QX} ${QY - 330 * QS})`}>
              <Sparkles t={f} count={10} r={260} seed="s4b" color={COLORS.yellow} />
            </g>
          ) : null}
          {/* the snow storm that blows in with him */}
          {f >= OPEN && swirl > 0 ? <Snowfall t={f * 2} count={90} seed="s4sw" area={[0, 300, 1080, 1500]} speed={1.5} wind={-8} swirl={swirl * 1.5} size={1.3} opacity={swirl} /> : null}
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>{f >= KELDI ? <AnimatedText text={'QORBOBO|KELDI!'} from={KELDI} stagger={6} entrance="slam" size={150} accentWords={['KELDI!']} accent={COLORS.yellow} rotate={-3} exitAt={end - 10} /> : null}</At>
      <DuckedSfx name="whoosh" at={0} gainDb={-12} />
      <DuckedSfx name="window_thump" at={BUMP - 1} gainDb={-2} />
      <DuckedSfx name="sleigh_bells" at={OPEN} gainDb={-10} />
      <DuckedSfx name="boom" at={LAND} gainDb={-12} />
      <DuckedSfx name="magic_sparkle" at={PRESENT} gainDb={-6} />
    </AbsoluteFill>
  );
};
