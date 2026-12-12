import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixPose, POSES, type Pose} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {AliXatosiCard, OpenLoopCard} from '../../../components/SeriesCards';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {ChoiceCard, FollowButton} from '../../ep06/scenes/common';
import {F} from './common';

/** Light bulb (idea) for card A. Origin = centre. */
const Bulb: React.FC = () => (
  <g>
    <circle cy={-20} r={62} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={7} />
    <rect x={-30} y={38} width={60} height={42} rx={8} fill="#94A3B8" stroke={COLORS.ink} strokeWidth={6} />
    <path d="M -18 -10 L 0 20 L 18 -10" stroke={COLORS.ink} strokeWidth={6} fill="none" strokeLinejoin="round" />
  </g>
);

/** Stopwatch for card B. Origin = centre. */
const Watch: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-14} y={-104} width={28} height={24} rx={6} fill={COLORS.ink} />
    <circle cy={-6} r={74} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={8} />
    <line x1={0} y1={-6} x2={Math.sin(f / 4) * 52} y2={-6 - Math.cos(f / 4) * 52} stroke={COLORS.red} strokeWidth={8} strokeLinecap="round" />
    <circle cy={-6} r={8} fill={COLORS.ink} />
  </g>
);

/**
 * 0:19 — teaser for 9-QISM ("very good" kasalligi), then "G‘OYA yoki VAQT?" with A/B cards, comment bubbles and the
 * follow tap; "ALI BILAN IELTS O‘RGAN!"; "ALI XATOSI #8" slides up into the lower half from "yoki" so it stays on
 * screen long enough to screenshot.
 */
export const S6Ending: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const TEASE = L.l03.localFrom;
  const Q = L.l04.localFrom - 2;
  const GOYA = wordAt(scene, 'l04', 3);
  const YOKI = wordAt(scene, 'l04', 4);
  const VAQT = wordAt(scene, 'l04', 5);
  const TAP = VAQT + 6;
  const BRAND = L.l04.localTo;
  const CARD = YOKI - 2;
  const end = scene.durationInFrames;
  const teaseOut = tween(f, [Q - 6, Q], [0, 1], EASE.in);
  const a = pop(f, GOYA - 2, 30, {damping: 11, stiffness: 190});
  const b = pop(f, VAQT - 2, 30, {damping: 11, stiffness: 190});
  const shade = tween(f, [CARD, CARD + 8], [0, 1]);
  const bubbles = [
    {at: GOYA + 6, x: 40, y: 880, text: 'A! G‘oya'},
    {at: VAQT + 2, x: 700, y: 880, text: 'B! Vaqt'},
  ];
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.shrug, lookX: 0.4, lookY: -0.6, headTilt: 10}},
      {at: Q, v: {...POSES.pointAtViewer, lookX: 0, lookY: 0}, dur: 6},
      {at: GOYA, v: {...POSES.stand, armL: [100, 30], armR: [20, 30], lookX: -0.8, lookY: -0.5, headTilt: -6}, dur: 6},
    ],
    mixPose,
  );
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement focus={[540, 1000]} keys={[{f: 0, zoom: 1.06}, {f: 10, zoom: 1.0, ease: EASE.out}, {f: end, zoom: 1.03}]}>
        <Stage>
          <BurstBackground id="e8s6" a="#3B82F6" b="#1E3A8A" cy={900} />
          {f >= Q ? (
            <g>
              {a > 0.01 ? (
                <g transform={`translate(300 ${690 + Math.sin(f / 9) * 6}) scale(${a * 0.62}) rotate(-4)`}>
                  <ChoiceCard label="G‘OYA" color={COLORS.blue} letter="A">
                    <Bulb />
                  </ChoiceCard>
                </g>
              ) : null}
              {b > 0.01 ? (
                <g transform={`translate(780 ${690 + Math.sin(f / 9 + 1) * 6}) scale(${b * 0.62}) rotate(4)`}>
                  <ChoiceCard label="VAQT" color="#B45309" letter="B">
                    <Watch f={f} />
                  </ChoiceCard>
                </g>
              ) : null}
              {bubbles.map((bb) => {
                const p = pop(f, bb.at, 30, {damping: 10, stiffness: 220});
                if (p <= 0.01) return null;
                const w = bb.text.length * 24 + 60;
                return (
                  <g key={bb.text} transform={`translate(${bb.x} ${bb.y}) scale(${p})`}>
                    <rect x={0} y={-36} width={w} height={72} rx={36} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} />
                    <path d="M 30 32 L 18 62 L 58 34 Z" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} strokeLinejoin="round" />
                    <rect x={20} y={24} width={44} height={12} fill={COLORS.white} />
                    <text x={w / 2} y={13} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill={COLORS.navy}>
                      {bb.text}
                    </text>
                  </g>
                );
              })}
            </g>
          ) : null}
          <AliCharacter x={540} y={2090} scale={1.15} pose={pose} expression={f < Q ? EXPRESSIONS.sheepish : EXPRESSIONS.excited} handL="open" handR={f >= Q && f < GOYA ? 'point' : 'open'} shadow={1} />
        </Stage>
      </CameraMovement>
      {f < Q ? (
        <div style={{opacity: 1 - teaseOut}}>
          <OpenLoopCard at={TEASE} top={300} label="KEYINGI QISM" episode="9-QISM" lines={['“very good”', 'kasalligi! Ali', 'davolanadimi?']} accent={['“very', 'good”']} />
        </div>
      ) : null}
      <At x={540} y={235}>
        {f >= Q && f < BRAND ? (
          <AnimatedText text={'NIMA QIYIN:|G‘OYA YOKI VAQT?'} from={Q + 2} stagger={3} entrance="pop" size={88} accentWords={['G‘OYA', 'VAQT?']} accent={COLORS.yellow} exitAt={BRAND - 4} />
        ) : f >= BRAND ? (
          <AnimatedText text={'ALI BILAN|IELTS O‘RGAN!'} from={BRAND} stagger={2} entrance="pop" size={92} accentWords={['IELTS']} accent={COLORS.yellow} />
        ) : null}
      </At>
      {f >= Q ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 950, display: 'flex', justifyContent: 'center', transform: 'scale(0.86)'}}>
          <FollowButton f={f} at={GOYA - 4} tap={TAP} />
        </div>
      ) : null}
      {shade > 0 ? <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(11,18,38,0) 1020px, rgba(11,18,38,${0.88 * shade}) 1080px)`}} /> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, transform: 'scale(0.8)', transformOrigin: '540px 1070px'}}>
        <AliXatosiCard at={CARD} n={8} mistake="190 so‘zda tugatdi" wrong="190 so‘z" right="250+ so‘z" fix="reja tuz: 4 paragraf, har birida misol" episode="8-QISM" top={1070} />
      </div>
      <DuckedSfx name="whoosh" at={TEASE} gainDb={-14} />
      <DuckedSfx name="pop" at={GOYA - 2} gainDb={-16} />
      <DuckedSfx name="pop" at={VAQT - 2} gainDb={-16} />
      <DuckedSfx name="bubble_pop" at={GOYA + 6} gainDb={-16} />
      <DuckedSfx name="stamp" at={CARD} gainDb={-10} />
      <DuckedSfx name="pop" at={TAP} gainDb={-14} />
    </AbsoluteFill>
  );
};
