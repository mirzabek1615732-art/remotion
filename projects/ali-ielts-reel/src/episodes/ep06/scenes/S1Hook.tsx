import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, walkPose, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {Sparkles} from '../../../components/Festive';
import {DustBurst} from '../../../components/Particles';
import {EASE, impactSquash, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {CountdownBoard, F, FestiveRoom} from './common';

const X = 360;
const Y = 1810;
const S = 1.25;

/** 0:00 — "ALI VA QORBOBO!" on frame 0; Ali bursts into the festive room; the New Year countdown ticks. */
export const S1Hook: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const LAND = 11;
  const YIL = wordAt(scene, 'l02', 0); // "Yangi"
  const end = scene.durationInFrames;

  // run in from the left, jump, land with a squash
  const runX = tween(f, [0, LAND], [-260, X], EASE.out);
  const hop = f < LAND ? -Math.sin((f / LAND) * Math.PI) * 120 : 0;
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: walkPose({...POSES.stand, bodyTilt: 10, armL: [60, 40], armR: [60, 40]}, f / 6, 1.4)},
      {at: LAND, v: {...POSES.fistUp, armL: [150, 25], armR: [150, 25], headTilt: -4, lookX: 0.2, lookY: -0.2}, dur: 4},
      {at: YIL - 2, v: {...POSES.pointUpRight, armR: [150, 10], lookX: 0.9, lookY: -0.8, headTilt: 8}, dur: 6},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.excited},
      {at: LAND, v: EXPRESSIONS.ecstatic, dur: 3},
      {at: YIL, v: mixExpression(EXPRESSIONS.excited, EXPRESSIONS.idea, 0.5), dur: 6},
    ],
    mixExpression,
  );
  const board = pop(f, YIL - 4, 30, {damping: 10, stiffness: 200});
  const secs = 57 + Math.min(2, Math.max(0, Math.floor((f - YIL + 6) / 14)));
  const tickAt = [YIL + 8, YIL + 22];

  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement
        focus={[540, 1250]}
        keys={[{f: 0, zoom: 1.12}, {f: LAND, zoom: 1.0, ease: EASE.out}, {f: YIL, zoom: 1.02}, {f: end, zoom: 1.1, y: 30}]}
        shakes={[{from: LAND, duration: 9, amplitude: 12}]}
      >
        <Stage>
          <FestiveRoom t={f} id="s1" pan={-f * 0.6} windowX={720} windowY={840} treeX={890} />
          <AliCharacter x={runX} y={Y + hop} scale={S} squash={impactSquash(f, LAND, 0.26)} pose={pose} expression={expr} handL={f >= LAND ? 'fist' : 'open'} handR={f >= YIL - 2 ? 'point' : f >= LAND ? 'fist' : 'open'} shadow={f >= LAND ? 1 : 0.5} />
          <DustBurst x={X} y={Y} at={LAND} count={10} spread={300} />
          {board > 0.01 ? (
            <g transform={`translate(720 ${830 - 40 * (1 - board)}) scale(${board * 0.85}) rotate(${(1 - board) * 8})`}>
              <CountdownBoard text={`23:59:${secs}`} />
              <Sparkles t={f} count={6} r={360} seed="cd" color={COLORS.yellow} />
            </g>
          ) : null}
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>
        <AnimatedText text={'ALI VA|QORBOBO!'} from={-14} stagger={3} entrance="slam" size={132} accentWords={['QORBOBO!']} accent={COLORS.yellow} rotate={-3} />
      </At>
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: COLORS.red, color: COLORS.white, border: `5px solid ${COLORS.navy}`, borderRadius: 999, padding: '8px 30px', fontFamily: F, fontWeight: 900, fontSize: 34, letterSpacing: 1, transform: `rotate(2deg) scale(${pop(f, -12, 30)})`, whiteSpace: 'nowrap', boxShadow: '4px 6px 0 rgba(0,0,0,0.35)'}}>
          6-QISM · YANGI YIL MAXSUS
        </div>
      </div>
      <DuckedSfx name="sleigh_bells" at={0} gainDb={-12} />
      <DuckedSfx name="whoosh" at={1} gainDb={-12} />
      <DuckedSfx name="impact" at={LAND} gainDb={-16} />
      {tickAt.map((t) => (
        <DuckedSfx key={t} name="tick" at={t} gainDb={-16} />
      ))}
    </AbsoluteFill>
  );
};
