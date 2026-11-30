import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, POSES} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {CameraMovement} from '../../../components/CameraMovement';
import {TEACHER_FACES, TeacherCharacter} from '../../../components/TeacherCharacter';
import {EASE, pop} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {Chip, F, talkAmount} from './common';

/** One confusable pair: two letter cards with how the English letter name sounds, and "≠" between. Origin = centre. */
const Pair: React.FC<{a: string; aSay: string; b: string; bSay: string; p: number}> = ({a, aSay, b, bSay, p}) => (
  <g transform={`scale(${p})`}>
    {[
      {x: -190, l: a, say: aSay},
      {x: 190, l: b, say: bSay},
    ].map((c) => (
      <g key={c.l} transform={`translate(${c.x} 0)`}>
        <rect x={-130} y={-120} width={260} height={240} rx={34} fill={COLORS.ink} opacity={0.3} transform="translate(8 12)" />
        <rect x={-130} y={-120} width={260} height={240} rx={34} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={7} />
        <text y={30} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={150} fill={COLORS.navy}>
          {c.l}
        </text>
        <rect x={-100} y={62} width={200} height={46} rx={23} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
        <text y={96} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={32} fill={COLORS.navy}>
          “{c.say}”
        </text>
      </g>
    ))}
    <circle r={52} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={6} />
    <text y={22} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={COLORS.white}>
      ≠
    </text>
  </g>
);

/** 0:46 — G/J and E/I sound alike when spelled; plus the Episode 4 callback 13/30. "Ehtiyot bo‘l!" */
export const S6Nuance: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const G = wordAt(scene, 't04', 0);
  const E = wordAt(scene, 't04', 3);
  const OX = wordAt(scene, 't04', 7); // "o‘xshash."
  const EHT = wordAt(scene, 't04', 8);
  const end = scene.durationInFrames;
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement focus={[540, 900]} keys={[{f: 0, zoom: 1.06}, {f: 10, zoom: 1.0, ease: EASE.out}, {f: end, zoom: 1.04}]}>
        <Stage>
          <BurstBackground id="e7s6" a="#7C3AED" b="#312E81" cy={800} />
          <g transform={`translate(540 ${440 + Math.sin(f / 10) * 6})`}>
            <Pair a="G" aSay="ji" b="J" bSay="jey" p={pop(f, G - 2, 30, {damping: 11, stiffness: 200})} />
          </g>
          <g transform={`translate(540 ${750 + Math.sin(f / 10 + 1) * 6})`}>
            <Pair a="E" aSay="i" b="I" bSay="ay" p={pop(f, E - 2, 30, {damping: 11, stiffness: 200})} />
          </g>
          {f >= OX - 2 ? (
            <g transform={`translate(380 1030) scale(${pop(f, OX - 2, 30, {damping: 10, stiffness: 220})}) rotate(-3)`}>
              <Chip text="13 / 30" sub="4-QISMNI ESLA" bg={COLORS.orange} size={62} />
            </g>
          ) : null}
          <TeacherCharacter x={250} y={2110} scale={1.05} face={f >= EHT ? TEACHER_FACES.stern : TEACHER_FACES.kind} lookX={0.6} lookY={-0.2} talk={talkAmount(f, [L.t04])} armR={f >= EHT ? 'point' : 'down'} armL="hip" />
          <AliCharacter x={810} y={2100} scale={1.1} pose={{...POSES.stand, armL: [20, 40], armR: [-10, -150], lookX: -0.6, lookY: -0.6, headTilt: -6}} expression={f >= EHT ? mixExpression(EXPRESSIONS.focused, EXPRESSIONS.motivated, 0.6) : EXPRESSIONS.focused} handL="open" handR="fist" itemR="pen" headphones />
          {f >= EHT - 2 ? (
            <g transform={`translate(800 1060) scale(${pop(f, EHT - 2, 30, {damping: 9, stiffness: 240})})`}>
              <path d="M 0 -78 L 82 64 L -82 64 Z" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={8} strokeLinejoin="round" />
              <text y={46} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={96} fill={COLORS.ink}>
                !
              </text>
            </g>
          ) : null}
        </Stage>
      </CameraMovement>
      <DuckedSfx name="pop" at={G - 2} gainDb={-18} />
      <DuckedSfx name="pop" at={E - 2} gainDb={-18} />
      <DuckedSfx name="notification" at={EHT - 2} gainDb={-16} />
    </AbsoluteFill>
  );
};
