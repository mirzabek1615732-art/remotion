import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, POSES} from '../../../components/AliCharacter';
import {CameraMovement} from '../../../components/CameraMovement';
import {EASE, pop, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {BookingForm, Chip, ScoreTicker} from './common';

/** 0:30 — the cost: two red crosses, the score ticks 32 → 30 with "-2"; misspelt = not counted. */
export const S4Cost: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const XATO = wordAt(scene, 'l06', 2);
  const IMLO = L.l07.localFrom;
  const HISOB = wordAt(scene, 'l07', 4);
  const end = scene.durationInFrames;
  const drop = f >= XATO + 2;
  const lossP = tween(f, [XATO + 2, XATO + 34], [0, 1], (t) => t);
  const flash = f >= XATO + 2 ? Math.max(0, 1 - (f - XATO - 2) / 10) : 0;
  const rule = pop(f, HISOB - 2, 30, {damping: 10, stiffness: 220});
  return (
    <AbsoluteFill style={{background: '#0B1226'}}>
      <CameraMovement focus={[540, 900]} keys={[{f: 0, zoom: 1.04}, {f: XATO, zoom: 1.04}, {f: XATO + 3, zoom: 1.12, ease: EASE.power4Out}, {f: end, zoom: 1.08}]} shakes={[{from: XATO + 2, duration: 8, amplitude: 10}]}>
        <Stage>
          <rect width={1080} height={1920} fill="#1E1B4B" />
          <circle cx={540} cy={820} r={700} fill={COLORS.red} opacity={0.08 + 0.15 * flash} />
          <g transform="translate(540 430) scale(0.92)">
            <ScoreTicker score={drop ? 30 : 32} loss={2} lossP={lossP} flash={flash} />
          </g>
          <g transform="translate(540 860) scale(0.62)">
            <BookingForm
              surname={{text: 'Witfeld', write: 1, underline: 1}}
              street={{text: 'Petigrew', write: 1, underline: 1}}
              marks={[
                {row: 1, ok: false, p: pop(f, wordAt(scene, 'l06', 0), 30, {damping: 9, stiffness: 260})},
                {row: 2, ok: false, p: pop(f, wordAt(scene, 'l06', 1), 30, {damping: 9, stiffness: 260})},
              ]}
            />
          </g>
          {rule > 0.01 ? (
            <g transform={`translate(540 1170) scale(${rule}) rotate(-3)`}>
              <Chip text="IMLO XATO = 0" sub="javob hisoblanmaydi" bg={COLORS.yellow} size={64} />
            </g>
          ) : null}
          <AliCharacter x={810} y={2070} scale={1.05} pose={{...POSES.armsUpShock, armL: [150, 20], armR: [150, 20], headTilt: f >= IMLO ? 6 : 0}} expression={f >= IMLO ? mixExpression(EXPRESSIONS.devastated, EXPRESSIONS.shocked, 0.3) : EXPRESSIONS.shocked} handL="open" handR="open" headphones shadow={0} />
        </Stage>
      </CameraMovement>
      <DuckedSfx name="wrong_buzzer" at={XATO + 2} gainDb={-12} />
    </AbsoluteFill>
  );
};
