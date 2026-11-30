import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {CameraMovement} from '../../../components/CameraMovement';
import {Desk} from '../../../components/Props';
import {MarkIcon} from '../../../components/SeriesCards';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {SpotlightRoom} from '../../ep04/scenes/S2Begins';
import {BookingForm, F, talkAmount} from './common';
import {ALI, FORM} from './S2Form';

/** 0:40 — practice: Ali spells each name letter by letter as he says it; "To‘g‘ri!"; card "5/5 ISM TO‘G‘RI". */
export const S7Improve: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const WF = wordAt(scene, 'a03', 0);
  const PG = wordAt(scene, 'a03', 1);
  const TOGRI = wordAt(scene, 'a03', 2);
  const BESH = L.l09.localFrom;
  const end = scene.durationInFrames;
  // he spells letter by letter as he says the names
  const w1 = tween(f, [0, PG - 4], [0, 1], (t) => t);
  const w2 = tween(f, [PG - 4, TOGRI - 2], [0, 1], (t) => t);
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookX: 0, lookY: -0.7, headTilt: 4}},
      {at: TOGRI - 8, v: {...POSES.fistUp, armL: [20, 40], armR: [150, 25], lookX: 0, lookY: -0.3, headTilt: -4}, dur: 4},
      {at: TOGRI - 2, v: {...POSES.thumbsUp, armL: [150, 20], lookX: 0, lookY: 0, headTilt: 6}, dur: 4},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.focused},
      {at: WF, v: mixExpression(EXPRESSIONS.focused, EXPRESSIONS.confident, 0.5), dur: 4},
      {at: TOGRI - 8, v: EXPRESSIONS.confident, dur: 4},
      {at: TOGRI - 2, v: EXPRESSIONS.proud, dur: 4},
      {at: BESH, v: mixExpression(EXPRESSIONS.proud, EXPRESSIONS.ecstatic, 0.5), dur: 6},
    ],
    mixExpression,
  );
  const card = pop(f, BESH - 2, 30, {damping: 11, stiffness: 190});
  const up = f >= TOGRI - 8 ? -60 : 0;
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement focus={[FORM.x, FORM.y]} keys={[{f: 0, zoom: 1.06}, {f: WF, zoom: 1.0, ease: EASE.inOut}, {f: end, zoom: 1.02}]}>
        <Stage>
          <SpotlightRoom light={1} />
          <g transform={`translate(${FORM.x} ${FORM.y}) scale(${FORM.s})`}>
            <BookingForm
              surname={{text: 'Whitfield', write: w1, color: '#15803D'}}
              street={{text: 'Pettigrew', write: w2, color: '#15803D'}}
              marks={[
                {row: 1, ok: true, p: pop(f, TOGRI - 2, 30, {damping: 9, stiffness: 260})},
                {row: 2, ok: true, p: pop(f, TOGRI + 4, 30, {damping: 9, stiffness: 260})},
              ]}
            />
          </g>
          <AliCharacter x={ALI.x} y={ALI.y + up} scale={ALI.s} pose={pose} expression={expr} handL="open" handR={f >= TOGRI - 2 ? 'thumbsUp' : 'fist'} itemL={f < TOGRI - 8 ? 'pen' : 'none'} talk={talkAmount(f, [L.a03])} headphones shadow={0} />
          <Desk x={540} y={1420} width={980} toFloor />
        </Stage>
      </CameraMovement>
      {card > 0.01 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 236, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `scale(${card}) rotate(-2deg)`, display: 'flex', alignItems: 'center', gap: 22, background: COLORS.white, border: `7px solid ${COLORS.ink}`, borderRadius: 30, padding: '14px 30px', boxShadow: '7px 10px 0 rgba(0,0,0,0.35)'}}>
            <div style={{fontFamily: F, fontWeight: 900, fontSize: 84, color: COLORS.green}}>5/5</div>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              <div style={{fontFamily: F, fontWeight: 900, fontSize: 44, color: COLORS.navy}}>ISM TO‘G‘RI</div>
              <div style={{display: 'flex', gap: 6, marginTop: 6}}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} style={{transform: `scale(${pop(f, BESH + 4 + i * 4, 30, {damping: 9, stiffness: 260})})`}}>
                    <MarkIcon ok size={40} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      <DuckedSfx name="correct" at={TOGRI - 2} gainDb={-12} />
      <DuckedSfx name="success" at={BESH + 4} gainDb={-14} />
    </AbsoluteFill>
  );
};
