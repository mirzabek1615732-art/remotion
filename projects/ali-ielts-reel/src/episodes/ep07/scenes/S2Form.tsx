import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {CameraMovement} from '../../../components/CameraMovement';
import {Desk} from '../../../components/Props';
import {EASE, pop, track, tween} from '../../../components/anim';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {SpotlightRoom} from '../../ep04/scenes/S2Begins';
import {BookingForm, Receptionist, talkAmount} from './common';

/** Shared set for the form and the trap. */
export const FORM = {x: 540, y: 760, s: 0.95};
export const RECEPT = {x: 175, y: 330};
export const ALI = {x: 540, y: 1860, s: 1.22};

/**
 * 0:07 — the booking form. The receptionist spells W-H-I-T-F-I-E-L-D; Ali, confident, doesn't write while she spells…
 * then "Oson! Vitfild!" and writes "Witfeld" the way it sounded.
 */
export const S2Form: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const E = L.e01;
  const SPELL = wordAt(scene, 'e01', 1); // "W,"
  const WRITE = wordAt(scene, 'a01', 1); // "Vitfild!"
  const end = scene.durationInFrames;
  const formIn = pop(f, 2, 30, {damping: 14, stiffness: 150});
  const speaking = f >= E.localFrom && f < E.localTo;

  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: -0.7, headTilt: 0}},
      {at: SPELL - 4, v: {...POSES.writing, armL: [-14, -100], armR: [40, -150], lookX: 0.4, lookY: -0.6, headTilt: -8}, dur: 6},
      {at: WRITE - 6, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: 0.9, headTilt: 6}, dur: 4},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.focused},
      {at: SPELL - 4, v: EXPRESSIONS.smug, dur: 6},
      {at: L.a01.localFrom, v: EXPRESSIONS.confident, dur: 4},
      {at: WRITE, v: mixExpression(EXPRESSIONS.confident, EXPRESSIONS.focused, 0.5), dur: 6},
    ],
    mixExpression,
  );
  const write = tween(f, [WRITE - 2, WRITE + 18], [0, 1], (t) => t);
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement focus={[FORM.x, FORM.y - 100]} keys={[{f: 0, zoom: 1.0}, {f: SPELL, zoom: 1.0}, {f: E.localTo, zoom: 1.06, ease: EASE.inOut}, {f: end, zoom: 1.08}]}>
        <Stage>
          <SpotlightRoom light={1} />
          <g transform={`translate(${FORM.x} ${FORM.y + (1 - formIn) * 600}) scale(${FORM.s}) rotate(${(1 - formIn) * 6})`}>
            <BookingForm surname={{text: 'Witfeld', write}} focus={f >= E.localFrom ? 1 : -1} />
          </g>
          {f >= E.localFrom - 10 ? (
            <g transform={`translate(${RECEPT.x} ${RECEPT.y}) scale(${pop(f, Math.max(-6, E.localFrom - 10), 30)})`}>
              <Receptionist t={f} level={speaking ? 1 : 0} r={100} />
            </g>
          ) : null}
          <AliCharacter x={ALI.x} y={ALI.y} scale={ALI.s} pose={pose} expression={expr} handL="open" handR={f >= SPELL - 4 && f < WRITE - 6 ? 'thumbsUp' : 'fist'} itemL="pen" talk={talkAmount(f, [L.a01])} headphones shadow={0} />
          <Desk x={540} y={1420} width={980} toFloor />
        </Stage>
      </CameraMovement>
      <DuckedSfx name="paper" at={2} gainDb={-14} />
      <DuckedSfx name="typing" at={WRITE - 2} gainDb={-18} />
    </AbsoluteFill>
  );
};
