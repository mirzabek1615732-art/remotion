import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {TitledBook} from '../../../components/Festive';
import {mixQorboboFace, mixQorboboPose, QORBOBO_FACES, QORBOBO_POSES, QorboboCharacter, type QorboboFace, type QorboboPose} from '../../../components/QorboboCharacter';
import {EASE, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {FestiveRoom, FreezeOverlay, talkAmount} from './common';

const A = {x: 420, y: 1840, s: 1.15};
const Q = {x: 640, y: 1860, s: 1.05};

/**
 * 0:36 — close on Ali: "Qorbobo, IELTS 8.0 qani?!"; cut to Qorbobo, perfectly deadpan:
 * "Bolam, men Qorboboman, IELTS examiner emasman!" — freeze-frame on the last word, giant type.
 */
export const S6Punch: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const QANI = wordAt(scene, 'a03', 3);
  const B = L.q01.localFrom - 6;
  const QB = wordAt(scene, 'q01', 2); // "Qorboboman"
  const EXAM = wordAt(scene, 'q01', 4);
  const FREEZE = wordAt(scene, 'q01', 5); // "emasman!"
  const end = scene.durationInFrames;

  if (f < B) {
    const head = {x: A.x, y: A.y - 560 * A.s};
    const pose = track<Pose>(
      f,
      [
        {at: 0, v: {...POSES.stand, bodyY: 14, armL: [8, 8], armR: [150, 10], lookX: 0.6, lookY: 0, headTilt: -4}},
        {at: QANI - 6, v: {...POSES.stand, bodyY: 6, armL: [80, 70], armR: [150, 10], lookX: 0.8, lookY: -0.1, headTilt: 10}, dur: 5},
      ],
      mixPose,
    );
    const expr = track<Expression>(
      f,
      [
        {at: 0, v: EXPRESSIONS.devastated},
        {at: QANI - 4, v: mixExpression(EXPRESSIONS.panic, EXPRESSIONS.devastated, 0.3), dur: 4},
      ],
      mixExpression,
    );
    const hand = {x: A.x + 165 * A.s, y: A.y - 553 * A.s};
    return (
      <AbsoluteFill style={{background: COLORS.navy}}>
        <CameraMovement
          focus={[head.x, head.y]}
          keys={[
            {f: 0, zoom: 1.7, x: 540 - head.x, y: 1000 - head.y},
            {f: QANI - 1, zoom: 1.85, x: 540 - head.x, y: 1000 - head.y, ease: EASE.inOut},
            {f: QANI + 3, zoom: 2.2, x: 540 - head.x, y: 980 - head.y, ease: EASE.power4Out},
            {f: B, zoom: 2.25, x: 540 - head.x, y: 980 - head.y},
          ]}
          shakes={[{from: QANI, duration: 8, amplitude: 6}]}
        >
          <Stage>
            <FestiveRoom t={f} id="s6a" pan={60} windowX={300} windowY={760} treeX={-60} />
            <AliCharacter x={A.x} y={A.y} scale={A.s} pose={pose} expression={expr} handL="open" handR="open" headphones talk={talkAmount(f, [L.a03])} />
            <g transform={`translate(${hand.x} ${hand.y - 105}) scale(0.62)`}>
              <TitledBook title="GRAMMAR" sub="IN USE" color={COLORS.blue} />
            </g>
            <g transform={`translate(${hand.x + 10} ${hand.y - 322}) rotate(4) scale(0.6)`}>
              <TitledBook title="READING" sub="PRACTICE TESTS" color={COLORS.green} w={240} h={360} />
            </g>
          </Stage>
        </CameraMovement>
      </AbsoluteFill>
    );
  }

  // ---------------- Qorbobo, deadpan
  const frozen = f >= FREEZE;
  const ff = frozen ? FREEZE : f;
  const head = {x: Q.x, y: Q.y - 560 * Q.s};
  const qpose = track<QorboboPose>(
    ff,
    [
      {at: B, v: {...QORBOBO_POSES.stand, armL: [-20, -110], armR: [-20, -110], lookX: -0.7, lookY: 0, headTilt: 0}},
      {at: QB, v: {...QORBOBO_POSES.stand, armL: [-20, -110], armR: [-20, -110], lookX: -0.1, lookY: 0, headTilt: 6}, dur: 10},
      {at: EXAM, v: {...QORBOBO_POSES.stand, armL: [-20, -110], armR: [-20, -110], lookX: 0, lookY: 0, headTilt: -4}, dur: 6},
    ],
    mixQorboboPose,
  );
  const qface = track<QorboboFace>(
    ff,
    [
      {at: B, v: QORBOBO_FACES.deadpan},
      {at: EXAM, v: {...QORBOBO_FACES.deadpan, eyeOpen: 0.32, browRaise: 0.3}, dur: 6},
    ],
    mixQorboboFace,
  );
  const fp = tween(f, [FREEZE, FREEZE + 4], [0, 1]);
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement
        focus={[head.x, head.y]}
        keys={[
          {f: B, zoom: 1.75, x: 540 - head.x, y: 1060 - head.y},
          {f: EXAM - 1, zoom: 1.9, x: 540 - head.x, y: 1060 - head.y, ease: EASE.inOut},
          {f: EXAM + 3, zoom: 2.15, x: 540 - head.x, y: 1060 - head.y, ease: EASE.power4Out},
          {f: FREEZE, zoom: 2.2, x: 540 - head.x, y: 1060 - head.y},
          {f: FREEZE + 3, zoom: 2.45, x: 540 - head.x, y: 1110 - head.y, ease: EASE.power4Out},
          {f: end, zoom: 2.5, x: 540 - head.x, y: 1110 - head.y},
        ]}
      >
        <Stage>
          <FestiveRoom t={ff} id="s6b" pan={-60} windowX={960} windowY={760} treeX={1160} glow={frozen ? 0.6 : 1} />
          <QorboboCharacter x={Q.x} y={Q.y} scale={Q.s} pose={qpose} face={qface} talk={frozen ? 0.15 : talkAmount(f, [L.q01]) * 0.8} frozen={frozen} blink={frozen ? 0 : undefined} />
        </Stage>
      </CameraMovement>
      {frozen ? <FreezeOverlay p={fp} /> : null}
      <At x={540} y={235}>{frozen ? <AnimatedText text={'MEN IELTS|EXAMINER|EMASMAN!'} from={FREEZE + 1} stagger={4} entrance="slam" size={128} accentWords={['EXAMINER']} accent={COLORS.yellow} rotate={-3} /> : null}</At>
      <DuckedSfx name="swish" at={B} gainDb={-18} />
      <DuckedSfx name="dramatic_hit" at={FREEZE} gainDb={-4} />
    </AbsoluteFill>
  );
};
