import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {CameraMovement} from '../../../components/CameraMovement';
import {mixFace, TEACHER_FACES, TeacherCharacter, type TeacherFace} from '../../../components/TeacherCharacter';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {Chip, F, talkAmount, WordCounter} from './common';

/**
 * 0:05 — Ali, philosopher pose, hangs a golden-framed proverb: "Qisqalik — iste'dod singlisi!". Ustoz walks in,
 * deadpan: "Singlisi emas." — the frame drops off the wall; "250 so‘z kerak!" — 250 slams in, "60 SO‘Z YETMAYDI".
 */
export const S2Clash: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const QIS = L.a01.localFrom;
  const SING = wordAt(scene, 'a01', 2);
  const T = L.t01.localFrom;
  const EMAS = wordAt(scene, 't01', 1);
  const N250 = wordAt(scene, 't01', 2);
  const KERAK = wordAt(scene, 't01', 4);
  const end = scene.durationInFrames;
  const walk = tween(f, [T - 14, T + 2], [1, 0], EASE.out);
  const frameIn = pop(f, QIS + 2, 30, {damping: 10, stiffness: 180});
  const fall = tween(f, [EMAS + 2, EMAS + 16], [0, 1], EASE.in);
  const slam = pop(f, N250 - 2, 30, {damping: 8, stiffness: 260});
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.pointUpRight, lookX: 0.3, lookY: -0.6, headTilt: -10}},
      {at: SING, v: {...POSES.fistsChest, lookX: 0.2, lookY: -0.3, headTilt: -6}, dur: 5},
      {at: EMAS, v: {...POSES.stand, armL: [25, 30], armR: [25, 30], lookX: 0.7, lookY: -0.2, headTilt: 4}, dur: 4},
      {at: N250, v: {...POSES.armsUpShock, armL: [140, 20], armR: [140, 20], lookX: 0.6, lookY: -0.6, headTilt: 0}, dur: 3},
      {at: KERAK + 4, v: {...POSES.shrug, lookX: 0.6, lookY: -0.1, headTilt: 10}, dur: 6},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.professor},
      {at: SING, v: mixExpression(EXPRESSIONS.professor, EXPRESSIONS.proud, 0.6), dur: 5},
      {at: EMAS, v: EXPRESSIONS.blank, dur: 3},
      {at: N250, v: EXPRESSIONS.shocked, dur: 3},
      {at: KERAK + 4, v: EXPRESSIONS.embarrassed, dur: 6},
    ],
    mixExpression,
  );
  const face = track<TeacherFace>(
    f,
    [
      {at: 0, v: TEACHER_FACES.skeptical},
      {at: T, v: mixFace(TEACHER_FACES.skeptical, TEACHER_FACES.disappointed, 0.5), dur: 4},
      {at: N250, v: TEACHER_FACES.stern, dur: 4},
    ],
    mixFace,
  );
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement focus={[540, 900]} keys={[{f: 0, zoom: 1.06}, {f: 10, zoom: 1.0, ease: EASE.out}, {f: N250 - 1, zoom: 1.0}, {f: N250 + 2, zoom: 1.08, ease: EASE.power4Out}, {f: end, zoom: 1.06}]} shakes={[{from: N250, duration: 6, amplitude: 8}]}>
        <Stage>
          <BurstBackground id="e8s2" a="#7C3AED" b="#312E81" cy={800} />
          {/* the golden proverb frame (drops off the wall on "emas") */}
          {frameIn > 0.01 && fall < 1 ? (
            <g transform={`translate(540 ${560 + fall * 900}) rotate(${fall * 38 + Math.sin(f / 8) * 1.5}) scale(${frameIn})`} opacity={1 - fall * 0.6}>
              <rect x={-420} y={-150} width={840} height={300} rx={14} fill={COLORS.ink} opacity={0.35} transform="translate(10 14)" />
              <rect x={-420} y={-150} width={840} height={300} rx={14} fill="#B45309" stroke={COLORS.ink} strokeWidth={7} />
              <rect x={-392} y={-122} width={784} height={244} rx={6} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={8} />
              <text y={-30} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={66} fill={COLORS.navy}>
                “Qisqalik —
              </text>
              <text y={56} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={66} fill={COLORS.navy}>
                iste'dod singlisi!”
              </text>
              <text x={360} y={108} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={26} fill="#92400E">
                — ALI (essay muallifi)
              </text>
            </g>
          ) : null}
          {/* 250 slams in; the gap under it */}
          {f >= N250 - 2 ? (
            <g>
              <g transform={`translate(540 ${640}) scale(${slam}) rotate(-3)`}>
                <WordCounter n={190} tone="bad" />
              </g>
              <g transform={`translate(540 ${880}) scale(${pop(f, KERAK - 2, 30, {damping: 9, stiffness: 240})}) rotate(3)`}>
                <Chip text="60 SO‘Z YETMAYDI!" bg={COLORS.yellow} fg={COLORS.navy} size={54} />
              </g>
            </g>
          ) : null}
          <AliCharacter x={300} y={2100} scale={1.08} pose={pose} expression={expr} handL="open" handR={f < SING ? 'point' : 'fist'} talk={talkAmount(f, [L.a01])} shadow={1} />
          <TeacherCharacter x={810 + walk * 420} y={2110} scale={1.05} face={face} lookX={-0.7} lookY={-0.1} headTilt={-4} talk={talkAmount(f, [L.t01])} armR={f >= N250 - 2 && f < KERAK + 10 ? 'point' : 'down'} armL="hip" />
        </Stage>
      </CameraMovement>
      <DuckedSfx name="magic_sparkle" at={QIS + 2} gainDb={-18} />
      <DuckedSfx name="whoosh" at={T - 14} gainDb={-18} />
      <DuckedSfx name="record_scratch" at={EMAS} gainDb={-14} />
      <DuckedSfx name="glass_burst" at={EMAS + 16} gainDb={-18} />
      <DuckedSfx name="dramatic_hit" at={N250 - 2} gainDb={-12} />
      <DuckedSfx name="pop" at={KERAK - 2} gainDb={-16} />
    </AbsoluteFill>
  );
};
