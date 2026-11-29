import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, walkPose, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {TaskSheet} from '../../../components/Festive';
import {DustBurst} from '../../../components/Particles';
import {mixQorboboFace, mixQorboboPose, QORBOBO_FACES, QORBOBO_POSES, QorboboCharacter, QorboboHat, runQorbobo, type QorboboFace, type QorboboPose} from '../../../components/QorboboCharacter';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {FestiveRoom, talkAmount} from './common';

const A = {x: 320, y: 1850, s: 1.12};
const Q = {x: 800, y: 1860, s: 1.05};

/**
 * 0:44 — Ali, all innocence, holds out a Writing Task 2 sheet. Qorbobo's eyes widen, beard trembles,
 * record scratch, "Yo‘q, yo‘q! Writing'ni o‘zing yoz!" — and he bolts, hat flying; Ali chases him with the paper.
 */
export const S7Escape: React.FC<{scene: TLScene}> = ({scene}) => {
  const f0 = useCurrentFrame();
  const L = scene.lines;
  const WRITING = wordAt(scene, 'a04', 3);
  const TASK = wordAt(scene, 'a04', 4);
  const YOZIB = wordAt(scene, 'a04', 7);
  const SCRATCH = L.a04.localTo + 2;
  const HOLD = 7; // record-scratch freeze
  // story time stops during the record scratch
  const f = f0 >= SCRATCH && f0 < SCRATCH + HOLD ? SCRATCH : f0 >= SCRATCH + HOLD ? f0 - HOLD : f0;
  const NO = L.q02.localFrom - HOLD;
  const OZING = wordAt(scene, 'q02', 3) - HOLD;
  const RUN = L.q02.localTo - HOLD - 2;
  const CHASE = L.l15.localFrom - HOLD + 10;
  const frozen = f0 >= SCRATCH && f0 < SCRATCH + HOLD;
  const end = scene.durationInFrames;

  const sheet = pop(f, 4, 30, {damping: 11, stiffness: 200});
  const tremble = tween(f, [TASK, TASK + 12], [0, 1]) * (f < RUN ? 1 : 0);
  const back = tween(f, [YOZIB, YOZIB + 10], [0, 50], EASE.out);
  // Qorbobo runs off to the right; Ali follows with the paper
  const runP = tween(f, [RUN, RUN + 26], [0, 1], EASE.in);
  const qx = Q.x + back + runP * 820;
  const chaseP = tween(f, [CHASE, CHASE + 40], [0, 1], EASE.in);
  const ax = A.x + chaseP * 1150;

  const qpose = track<QorboboPose>(
    f,
    [
      {at: 0, v: {...QORBOBO_POSES.stand, armL: [-20, -110], armR: [-20, -110], lookX: -0.8, lookY: 0.2, headTilt: -4}},
      {at: WRITING, v: {...QORBOBO_POSES.stand, armL: [-10, -100], armR: [-10, -100], lookX: -0.9, lookY: 0.3, headTilt: 4}, dur: 4},
      {at: TASK, v: {...QORBOBO_POSES.defend, lookX: -0.9, lookY: 0.2}, dur: 6},
      {at: NO, v: {...QORBOBO_POSES.handsUp, lookX: -0.6, lookY: 0, headTilt: 8}, dur: 4},
      {at: OZING - 4, v: {...QORBOBO_POSES.stand, armL: [100, 10], armR: [20, 30], lookX: -1, lookY: 0, headTilt: -6}, dur: 4},
      {at: RUN, v: {...QORBOBO_POSES.stand, bodyTilt: 16, armL: [40, 30], armR: [40, 30], lookX: 1, lookY: 0, hatTilt: 0}, dur: 3},
    ],
    mixQorboboPose,
  );
  const qface = track<QorboboFace>(
    f,
    [
      {at: 0, v: QORBOBO_FACES.warm},
      {at: WRITING, v: QORBOBO_FACES.nervous, dur: 4},
      {at: TASK, v: QORBOBO_FACES.scared, dur: 5},
      {at: NO, v: QORBOBO_FACES.panic, dur: 3},
      {at: OZING - 4, v: mixQorboboFace(QORBOBO_FACES.panic, QORBOBO_FACES.nervous, 0.5), dur: 4},
      {at: RUN, v: QORBOBO_FACES.panic, dur: 3},
    ],
    mixQorboboFace,
  );
  const running = f >= RUN;
  const qp = running ? runQorbobo(qpose, (f - RUN) / 7, 1.1) : qpose;
  // head shake on "yo‘q, yo‘q"
  const shake = f >= NO && f < OZING - 4 ? Math.sin((f - NO) * 0.9) * 10 : 0;

  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.stand, armL: [20, 40], armR: [-10, -120], lookX: 0.7, lookY: 0, headTilt: 8}},
      {at: 6, v: {...POSES.stand, armL: [30, 50], armR: [110, -30], lookX: 0.8, lookY: 0, headTilt: 10}, dur: 6},
      {at: NO, v: {...POSES.stand, armL: [30, 50], armR: [110, -30], lookX: 0.9, lookY: -0.1, headTilt: -4}, dur: 4},
      {at: RUN, v: {...POSES.stand, armL: [60, 40], armR: [110, -30], lookX: 1, lookY: 0, headTilt: 4}, dur: 4},
      {at: CHASE, v: {...POSES.stand, bodyTilt: 12, armL: [60, 40], armR: [120, -20], lookX: 1, lookY: 0, headTilt: -4}, dur: 4},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.sheepish},
      {at: WRITING, v: mixExpression(EXPRESSIONS.sheepish, EXPRESSIONS.confident, 0.5), dur: 6},
      {at: NO, v: EXPRESSIONS.shocked, dur: 4},
      {at: RUN + 4, v: EXPRESSIONS.blank, dur: 4},
      {at: CHASE, v: mixExpression(EXPRESSIONS.motivated, EXPRESSIONS.sheepish, 0.4), dur: 5},
    ],
    mixExpression,
  );
  const ap = f >= CHASE ? walkPose(pose, (f - CHASE) / 7, 1.5) : pose;
  // hand position for armR [110, -30] (sheet goes with it)
  const hand = {x: ax + 269 * A.s, y: A.y - 398 * A.s};
  // hat: knocked off as he turns, arcs back and lands on the floor
  const hatP = tween(f, [RUN + 4, RUN + 24], [0, 1]);
  const hatLand = {x: 600, y: 1850};
  const hatRock = f >= RUN + 24 ? Math.sin((f - RUN - 24) / 3) * 18 * Math.exp(-(f - RUN - 24) / 18) : 0;

  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement
        focus={[560, 1250]}
        keys={[
          {f: 0, zoom: 1.05},
          {f: TASK, zoom: 1.12, x: -60, ease: EASE.inOut},
          {f: SCRATCH, zoom: 1.12, x: -60},
          {f: SCRATCH + 2, zoom: 1.3, x: -140, y: 60, rot: -4, ease: EASE.power4Out},
          {f: NO + 8, zoom: 1.08, x: -40, y: 0, rot: 0, ease: EASE.out},
          {f: RUN, zoom: 1.05, x: 0},
          {f: end, zoom: 1.0, x: 0},
        ]}
        shakes={[{from: NO, duration: 10, amplitude: 8}]}
      >
        <Stage>
          <FestiveRoom t={f} id="s7" pan={-f0 * 0.2} windowX={560} windowY={760} treeX={110} treeScale={0.75} />
          {/* motion streaks behind the runaway */}
          {running && qx < 1400
            ? [0, 1, 2, 3].map((i) => (
                <line key={i} x1={qx - 220 - i * 30} x2={qx - 420 - i * 60} y1={Q.y - 620 + i * 150} y2={Q.y - 620 + i * 150} stroke={COLORS.white} strokeWidth={10} strokeLinecap="round" opacity={0.5} />
              ))
            : null}
          {qx < 1400 ? (
            <g transform={`rotate(${shake} ${qx} ${Q.y - 470 * Q.s})`}>
              <QorboboCharacter x={qx} y={Q.y} scale={Q.s} pose={qp} face={qface} flip={running} tremble={tremble} hat={hatP <= 0} talk={talkAmount(f0, [L.q02])} frozen={frozen} />
            </g>
          ) : null}
          {hatP > 0 ? <QorboboHat x={Q.x + back + 40 + (hatLand.x - Q.x - back - 40) * hatP} y={Q.y - 700 * Q.s + (hatLand.y - (Q.y - 700 * Q.s)) * hatP - Math.sin(hatP * Math.PI) * 260} rotate={hatP * -200 + hatRock} scale={Q.s * 0.9} /> : null}
          {running ? <DustBurst x={Q.x + back + 40} y={Q.y} at={RUN + 2} count={12} spread={380} /> : null}
          {ax < 1400 ? <AliCharacter x={ax} y={A.y} scale={A.s} pose={ap} expression={expr} handL="open" handR="open" talk={talkAmount(f0, [L.a04])} frozen={frozen} /> : null}
          {sheet > 0.01 && ax < 1400 ? (
            <g transform={`translate(${hand.x + 20} ${hand.y - 110}) rotate(${6 + Math.sin(f / 5) * 2}) scale(${0.62 * sheet})`}>
              <TaskSheet />
            </g>
          ) : null}
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>{f0 >= SCRATCH && f < NO + 18 ? <AnimatedText text={'WRITING|TASK 2?!'} from={SCRATCH} stagger={3} entrance="slam" size={140} color={COLORS.white} accentWords={['2?!']} accent={COLORS.red} rotate={-4} exitAt={NO + 12} /> : null}</At>
      <DuckedSfx name="gulp" at={YOZIB + 2} gainDb={-10} />
      <DuckedSfx name="record_scratch" at={SCRATCH} gainDb={-6} />
      <DuckedSfx name="cartoon_run" at={RUN + HOLD - 2} gainDb={-6} />
      <DuckedSfx name="whoosh" at={CHASE + HOLD} gainDb={-14} />
    </AbsoluteFill>
  );
};
