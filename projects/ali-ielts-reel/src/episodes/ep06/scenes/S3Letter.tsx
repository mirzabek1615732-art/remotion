import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {Envelope, Letter, letterLayout, Sparkles} from '../../../components/Festive';
import {Desk, Lamp} from '../../../components/Props';
import {EASE, impactSquash, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {Pencil} from '../../ep04/scenes/common';
import {F, FestiveRoom, talkAmount} from './common';

const LETTER_WORDS = ['Qorbobo,', 'menga', 'bu', 'yil', 'IELTS', '8.0', 'olib', 'keling.', 'Iloji', 'bo‘lsa,', 'Speaking', 'ham', 'balandroq', 'bo‘lsin!'];
const LX = 590;
const LY = 920;

/**
 * 0:09 — Ali has one wish ("bitta"), shouts it ("IELTS 8.0!"), then writes the letter word by word as he reads
 * it aloud, draws a giant 8.0, folds it into an envelope that flies off into the night.
 */
export const S3Letter: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const BITTA = wordAt(scene, 'l05', 3);
  const SHOUT = L.a01.localFrom;
  const EIGHT_SAID = wordAt(scene, 'a01', 1);
  const B = L.a02.localFrom - 4; // cut to the letter
  const W = (i: number) => wordAt(scene, 'a02', i);
  const DONE = L.a02.localTo;
  const FOLD = DONE + 2;
  const FLY = FOLD + 8;
  const end = scene.durationInFrames;

  if (f < B) {
    // ---------------- shot A: at the desk
    const UP = SHOUT - 3;
    const pose = track<Pose>(
      f,
      [
        {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [40, -150], lookX: 0.5, lookY: -0.6, headTilt: 6}},
        {at: BITTA - 4, v: {...POSES.writing, armL: [-14, -100], armR: [150, 10], lookX: 0, lookY: -0.2, headTilt: -4}, dur: 5},
        {at: UP, v: {...POSES.fistUp, armL: [150, 25], armR: [150, 25], headTilt: -6, lookX: 0, lookY: -0.3}, dur: 4},
      ],
      mixPose,
    );
    const expr = track<Expression>(
      f,
      [
        {at: 0, v: mixExpression(EXPRESSIONS.focused, EXPRESSIONS.idea, 0.3)},
        {at: BITTA - 4, v: EXPRESSIONS.confident, dur: 5},
        {at: UP, v: EXPRESSIONS.ecstatic, dur: 3},
      ],
      mixExpression,
    );
    const jump = f >= UP ? -Math.max(0, Math.sin(((f - UP) / 14) * Math.PI)) * 140 * (f - UP < 14 ? 1 : 0) : 0;
    const one = pop(f, BITTA - 2, 30, {damping: 9, stiffness: 220});
    return (
      <AbsoluteFill style={{background: COLORS.navy}}>
        <CameraMovement focus={[540, 1250]} keys={[{f: 0, zoom: 1.06}, {f: UP, zoom: 1.12, y: 20, ease: EASE.inOut}, {f: UP + 6, zoom: 1.0, y: 0, ease: EASE.power4Out}, {f: B, zoom: 1.04}]} shakes={[{from: EIGHT_SAID, duration: 8, amplitude: 10}]}>
          <Stage>
            <FestiveRoom t={f} id="s3a" pan={-40 - f * 0.25} windowX={760} windowY={820} treeX={940} warm={0.8} />
            <Lamp x={830} y={1380} on={1} />
            <AliCharacter x={500} y={(f >= UP ? 1760 : 1820) + jump} scale={1.2} squash={f >= UP ? impactSquash(f, UP + 14, 0.2) : 0} pose={pose} expression={expr} handL={f >= UP ? 'fist' : 'open'} handR={f >= BITTA - 4 && f < UP ? 'point' : f >= UP ? 'fist' : 'open'} itemL={f < UP ? 'pen' : 'none'} talk={talkAmount(f, [L.a01])} shadow={0} />
            <Desk x={540} y={1400} width={1000} toFloor />
            {one > 0.01 && f < UP ? (
              <g transform={`translate(770 ${980}) scale(${one}) rotate(-6)`}>
                <circle r={90} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={8} />
                <text y={44} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={130} fill={COLORS.navy}>
                  1
                </text>
              </g>
            ) : null}
          </Stage>
        </CameraMovement>
        <At x={540} y={235}>
          {f >= UP ? <AnimatedText text={'IELTS|8.0!'} from={SHOUT} stagger={Math.max(3, EIGHT_SAID - SHOUT)} entrance="slam" size={170} accentWords={['8.0!']} accent={COLORS.yellow} rotate={-4} /> : null}
        </At>
        <DuckedSfx name="pop" at={BITTA - 2} gainDb={-18} />
        <DuckedSfx name="whoosh" at={UP} gainDb={-14} />
        <DuckedSfx name="impact" at={EIGHT_SAID} gainDb={-14} />
      </AbsoluteFill>
    );
  }

  // ---------------- shot B: the letter, written word by word as Ali reads it
  const shown = LETTER_WORDS.filter((_, i) => f >= W(i) - 1).length;
  const EIGHT = W(5);
  const eight = tween(f, [EIGHT, EIGHT + 22], [0, 1], EASE.inOut);
  const lay = letterLayout(LETTER_WORDS);
  const cur = lay[Math.max(0, shown - 1)];
  const drawing8 = f >= EIGHT && f < EIGHT + 22;
  const tip = drawing8
    ? {x: Math.sin((f - EIGHT) / 2.2) * 90, y: 900 / 2 - 210 + Math.cos((f - EIGHT) / 2.2) * 60}
    : {x: cur.x + cur.w * Math.min(1, (f - W(Math.max(0, shown - 1))) / 8), y: cur.y - 4 + Math.sin(f * 1.7) * 6};
  const fold = tween(f, [FOLD, FOLD + 8], [0, 1], EASE.in);
  const fly = tween(f, [FLY, end + 6], [0, 1], EASE.in);
  const envIn = pop(f, FOLD + 5, 30, {damping: 12, stiffness: 220});
  const aliPose: Pose = {...POSES.stand, armL: [20, 40], armR: [-20, -120], lookX: 0.6, lookY: -0.7, headTilt: 8};
  return (
    <AbsoluteFill style={{background: '#6B3F26'}}>
      <CameraMovement focus={[LX, LY]} keys={[{f: B, zoom: 1.0}, {f: EIGHT, zoom: 1.04, ease: EASE.inOut}, {f: FOLD, zoom: 1.08}, {f: end, zoom: 1.0, ease: EASE.out}]}>
        <Stage>
          <defs>
            <radialGradient id="s3b-warm" cx="0.55" cy="0.45" r="0.75">
              <stop offset="0%" stopColor="#FCD34D" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#7C2D12" stopOpacity={0.6} />
            </radialGradient>
          </defs>
          <rect width={1080} height={1920} fill="#8B5A3C" />
          {Array.from({length: 12}).map((_, i) => (
            <path key={i} d={`M -40 ${i * 170 + 40} Q 540 ${i * 170 + 70 + (i % 3) * 20} 1120 ${i * 170 + 30}`} stroke="#6B3F26" strokeWidth={5} fill="none" opacity={0.5} />
          ))}
          <rect width={1080} height={1920} fill="url(#s3b-warm)" />
          {/* the letter, then folding into the envelope */}
          <g transform={`translate(${LX} ${LY}) rotate(-2) scale(${1 - fold * 0.55} ${1 - fold * 0.8})`} opacity={1 - fold}>
            <Letter words={LETTER_WORDS} shown={shown} eight={eight} highlight={['8.0', 'Speaking']} />
          </g>
          {f < FOLD ? (
            <g transform={`translate(${LX + tip.x} ${LY + tip.y}) rotate(118) translate(-75 0)`}>
              <Pencil len={150} />
            </g>
          ) : null}
          {envIn > 0.01 ? (
            <g transform={`translate(${LX + fly * 700} ${LY - fly * 1300}) rotate(${-8 - fly * 30}) scale(${envIn * (1.3 - fly * 0.6)})`}>
              {fly > 0 ? <Sparkles t={f} count={10} r={260} seed="env" color={COLORS.yellow} /> : null}
              <Envelope flap={tween(f, [FOLD + 5, FOLD + 10], [0, 1])} glow={fly > 0 ? 1 : 0.4} />
            </g>
          ) : null}
          {/* Ali peeks in from the bottom, reading his letter aloud */}
          <AliCharacter x={210} y={2330 + fold * 400} scale={1.55} pose={aliPose} expression={f >= EIGHT ? EXPRESSIONS.proud : EXPRESSIONS.focused} handL="open" handR="fist" itemR="pen" talk={talkAmount(f, [L.a02])} shadow={0} />
        </Stage>
      </CameraMovement>
      <At x={540} y={235}>
        <AnimatedText text={'QORBOBOGA|XAT'} from={B + 2} stagger={4} entrance="drop" size={96} accentWords={['XAT']} accent={COLORS.yellow} rotate={-2} exitAt={FOLD} />
      </At>
      <DuckedSfx name="pencil_scribble" at={B + 6} gainDb={-12} />
      <DuckedSfx name="ding" at={EIGHT + 4} gainDb={-14} />
      <DuckedSfx name="pencil_scribble" at={W(9)} gainDb={-12} />
      <DuckedSfx name="paper" at={FOLD} gainDb={-10} />
      <DuckedSfx name="magic_sparkle" at={FLY} gainDb={-10} />
    </AbsoluteFill>
  );
};
