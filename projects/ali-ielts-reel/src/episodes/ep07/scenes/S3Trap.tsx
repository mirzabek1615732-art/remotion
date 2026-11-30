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
import {ClockIcon} from '../../ep03/scenes/common';
import {SpotlightRoom} from '../../ep04/scenes/S2Begins';
import {BookingForm, F, LetterTiles, Receptionist, talkAmount} from './common';
import {ALI, FORM, RECEPT} from './S2Form';

/**
 * 0:17 — "Pettigrew… P, E, double T…": Ali freezes on "double", the clock ticks, he writes "Petigrew" with one T.
 * "Double nima?!" Then both answers get a red underline: he wrote the sound, not the word.
 */
export const S3Trap: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const E = L.e02;
  const DOUBLE = wordAt(scene, 'e02', 7);
  const G = wordAt(scene, 'e02', 10);
  const PANIC = L.a02.localFrom;
  const TMI = wordAt(scene, 'a02', 3);
  const UL1 = L.l05.localFrom + 2;
  const UL2 = wordAt(scene, 'l05', 3); // "ovozni"
  const end = scene.durationInFrames;
  const speaking = f >= E.localFrom && f < E.localTo;
  const write2 = tween(f, [G - 4, E.localTo - 10], [0, 1], (t) => t);
  const lost = f >= DOUBLE && f < L.l05.localFrom;

  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0.2, lookY: -0.6, headTilt: 4}},
      {at: DOUBLE, v: {...POSES.writing, armL: [-14, -100], armR: [150, 30], lookX: 0.6, lookY: -0.8, headTilt: -10}, dur: 4},
      {at: G - 6, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: 0.9, headTilt: 8}, dur: 5},
      {at: PANIC, v: {...POSES.armsUpShock, armL: [150, 20], armR: [150, 20], lookX: 0, lookY: -0.5, headTilt: 0}, dur: 3},
      {at: TMI - 4, v: {...POSES.shrug, lookX: -0.4, lookY: -0.3, headTilt: 10}, dur: 5},
      {at: UL1, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: -0.8, headTilt: 0}, dur: 6},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.focused},
      {at: DOUBLE, v: EXPRESSIONS.blank, dur: 3},
      {at: G - 6, v: mixExpression(EXPRESSIONS.focused, EXPRESSIONS.sheepish, 0.5), dur: 5},
      {at: PANIC, v: EXPRESSIONS.panic, dur: 3},
      {at: UL1, v: EXPRESSIONS.disappointed, dur: 6},
    ],
    mixExpression,
  );
  const tick = Math.floor(f / 15);
  const choices = pop(f, TMI - 4, 30, {damping: 10, stiffness: 220});
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement
        focus={[FORM.x, FORM.y]}
        keys={[{f: 0, zoom: 1.08}, {f: DOUBLE, zoom: 1.08}, {f: DOUBLE + 3, zoom: 1.14, ease: EASE.power4Out}, {f: PANIC, zoom: 1.04, ease: EASE.out}, {f: UL1, zoom: 1.1, x: -20, rot: 1.2}, {f: UL1 + 10, zoom: 1.22, x: 0, y: 40, rot: 0, ease: EASE.inOut}, {f: end, zoom: 1.24, y: 40}]}
        shakes={[{from: PANIC, duration: 8, amplitude: 8}]}
      >
        <Stage>
          <SpotlightRoom light={1} />
          <g transform={`translate(${FORM.x} ${FORM.y}) scale(${FORM.s})`}>
            <BookingForm
              surname={{text: 'Witfeld', write: 1, underline: tween(f, [UL1, UL1 + 10], [0, 1])}}
              street={{text: 'Petigrew', write: write2, underline: tween(f, [UL2, UL2 + 10], [0, 1])}}
              focus={f < UL1 ? 2 : -1}
            />
          </g>
          <g transform={`translate(${RECEPT.x} ${RECEPT.y})`}>
            <Receptionist t={f} level={speaking ? 1 : 0} r={100} />
          </g>
          {/* the ticking clock */}
          <g transform={`translate(930 320) rotate(${lost ? Math.sin(f) * 4 : 0}) scale(${1 + (f % 15 < 3 ? 0.06 : 0)})`}>
            <ClockIcon size={78} t={tick * 2} />
          </g>
          <AliCharacter x={ALI.x} y={ALI.y} scale={ALI.s} pose={pose} expression={expr} handL="open" handR={f >= PANIC && f < UL1 ? 'open' : 'fist'} itemL="pen" talk={talkAmount(f, [L.a02])} headphones shadow={0} />
          <Desk x={540} y={1420} width={980} toFloor />
          {/* "one T or two?" */}
          {choices > 0.01 && f < UL1 ? (
            <g transform={`translate(540 1180) scale(${choices})`}>
              <g transform="translate(-350 0) rotate(-6)">
                <LetterTiles letters={['T']} lit={1} size={110} />
                <text y={-80} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={7} paintOrder="stroke">
                  BITTA?
                </text>
              </g>
              <g transform="translate(330 0) rotate(6)">
                <LetterTiles letters={['T', 'T']} lit={2} size={110} color={COLORS.orange} />
                <text y={-80} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={7} paintOrder="stroke">
                  IKKITA?
                </text>
              </g>
            </g>
          ) : null}
          {lost && f < PANIC ? (
            <text x={ALI.x + 150} y={1100 + Math.sin(f / 3) * 8} fontFamily={F} fontWeight={900} fontSize={120} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={8} paintOrder="stroke">
              ?
            </text>
          ) : null}
        </Stage>
      </CameraMovement>
      {[0, 1, 2, 3].map((i) => (
        <DuckedSfx key={i} name="tick" at={DOUBLE + i * 15} gainDb={-16} />
      ))}
      <DuckedSfx name="record_scratch" at={PANIC - 4} gainDb={-14} />
      <DuckedSfx name="slide_down" at={UL1} gainDb={-14} />
    </AbsoluteFill>
  );
};
