import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixPose, POSES, type Pose} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {TaskSheet} from '../../../components/Festive';
import {AliXatosiCard, OpenLoopCard} from '../../../components/SeriesCards';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {ChoiceCard, FollowButton} from '../../ep06/scenes/common';
import {Chip, F, LetterTiles} from './common';

/**
 * 0:45 — right after the lesson, the next-episode teaser (Ali's 190-word essay, 8-QISM); then "HARFLAR yoki
 * RAQAMLAR?" with A/B cards, comment bubbles and the follow tap; "ALI BILAN IELTS O‘RGAN!"; last, "ALI XATOSI #7".
 */
export const S8Ending: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const TEASE = L.l11.localFrom - 2;
  const N190 = wordAt(scene, 'l11', 4);
  const Q = L.l10.localFrom - 2;
  const HARF = wordAt(scene, 'l10', 3);
  const RAQ = wordAt(scene, 'l10', 5);
  const TAP = RAQ + 12;
  const BRAND = L.l10.localTo + 2;
  const CARD = L.l10.localTo + 16;
  const end = scene.durationInFrames;
  const teaseOut = tween(f, [Q - 6, Q], [0, 1], EASE.in);
  const a = pop(f, HARF - 2, 30, {damping: 11, stiffness: 190});
  const b = pop(f, RAQ - 2, 30, {damping: 11, stiffness: 190});
  const bubbles = [
    {at: HARF + 6, x: 40, y: 1100, text: 'A! Harflar'},
    {at: RAQ, x: 690, y: 1100, text: 'B! 13 va 30'},
    {at: RAQ + 8, x: 640, y: 1190, text: 'Ikkalasi ham!'},
  ];
  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.stand, armL: [20, 40], armR: [70, -40], lookX: 0.6, lookY: -0.6, headTilt: 8}},
      {at: Q, v: {...POSES.pointAtViewer, lookX: 0, lookY: 0}, dur: 6},
      {at: HARF, v: {...POSES.stand, armL: [100, 30], armR: [20, 30], lookX: -0.8, lookY: -0.5, headTilt: -6}, dur: 6},
      {at: RAQ, v: {...POSES.stand, armL: [20, 30], armR: [100, 30], lookX: 0.8, lookY: -0.5, headTilt: 6}, dur: 6},
      {at: BRAND, v: {...POSES.thumbsUp, armL: [20, 30], lookX: 0, lookY: 0, headTilt: 4}, dur: 5},
    ],
    mixPose,
  );
  const sheet = pop(f, TEASE + 6, 30, {damping: 12, stiffness: 190});
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement focus={[540, 1000]} keys={[{f: 0, zoom: 1.06}, {f: 10, zoom: 1.0, ease: EASE.out}, {f: Q, zoom: 1.02}, {f: Q + 6, zoom: 1.0, ease: EASE.out}, {f: end, zoom: 1.03}]}>
        <Stage>
          <BurstBackground id="e7s8" a="#3B82F6" b="#1E3A8A" cy={900} />
          {/* teaser props: the essay sheet and the word count */}
          {f < Q && sheet > 0.01 ? (
            <g opacity={1 - teaseOut}>
              <g transform={`translate(780 1180) scale(${0.72 * sheet}) rotate(8)`}>
                <TaskSheet />
              </g>
              {f >= N190 - 2 ? (
                <g transform={`translate(280 1150) scale(${pop(f, N190 - 2, 30, {damping: 9, stiffness: 240})}) rotate(-5)`}>
                  <Chip text="190 / 250" sub="SO‘Z" bg={COLORS.red} fg={COLORS.white} size={58} />
                </g>
              ) : null}
            </g>
          ) : null}
          {/* the question */}
          {f >= Q && f < CARD ? (
            <g>
              {a > 0.01 ? (
                <g transform={`translate(290 ${800 + Math.sin(f / 9) * 8}) scale(${a * 0.88}) rotate(-4)`}>
                  <ChoiceCard label="HARFLAR" color={COLORS.blue} letter="A">
                    <LetterTiles letters={['A', 'B', 'C']} lit={3} size={90} />
                  </ChoiceCard>
                </g>
              ) : null}
              {b > 0.01 ? (
                <g transform={`translate(790 ${800 + Math.sin(f / 9 + 1) * 8}) scale(${b * 0.88}) rotate(4)`}>
                  <ChoiceCard label="RAQAMLAR" color="#B45309" letter="B">
                    <text y={40} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill={COLORS.navy}>
                      13/30
                    </text>
                  </ChoiceCard>
                </g>
              ) : null}
              {bubbles.map((bb) => {
                const p = pop(f, bb.at, 30, {damping: 10, stiffness: 220});
                if (p <= 0.01) return null;
                const w = bb.text.length * 26 + 60;
                return (
                  <g key={bb.text} transform={`translate(${bb.x} ${bb.y}) scale(${p})`}>
                    <rect x={0} y={-40} width={w} height={80} rx={40} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} />
                    <path d="M 30 36 L 18 68 L 58 38 Z" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} strokeLinejoin="round" />
                    <rect x={20} y={28} width={44} height={12} fill={COLORS.white} />
                    <text x={w / 2} y={14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={COLORS.navy}>
                      {bb.text}
                    </text>
                  </g>
                );
              })}
            </g>
          ) : null}
          <AliCharacter x={540} y={2090} scale={1.15} pose={pose} expression={f < Q ? EXPRESSIONS.sheepish : f >= BRAND ? EXPRESSIONS.proud : EXPRESSIONS.excited} handL="open" handR={f >= Q && f < HARF ? 'point' : f >= BRAND ? 'thumbsUp' : 'open'} headphones />
        </Stage>
      </CameraMovement>
      {/* teaser card, right after the lesson */}
      {f < Q ? (
        <div style={{opacity: 1 - teaseOut}}>
          <OpenLoopCard at={TEASE} top={300} label="KEYINGI QISM" episode="8-QISM" lines={["Ali essay'ni 190 so‘zda", 'tugatdi. Examiner', 'nima deydi?']} accent={['190', 'Examiner']} />
        </div>
      ) : null}
      <At x={540} y={235}>
        {f >= Q && f < BRAND ? (
          <AnimatedText text={'HARFLAR|YOKI RAQAMLAR?'} from={Q + 2} stagger={Math.max(3, Math.round((RAQ - HARF) / 2))} entrance="pop" size={100} accentWords={['HARFLAR', 'RAQAMLAR?']} accent={COLORS.yellow} exitAt={BRAND - 6} />
        ) : f >= BRAND && f < CARD ? (
          <AnimatedText text={'ALI BILAN|IELTS O‘RGAN!'} from={BRAND} stagger={3} entrance="pop" size={100} accentWords={['IELTS']} accent={COLORS.yellow} />
        ) : null}
      </At>
      {f >= Q && f < CARD ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center'}}>
          <FollowButton f={f} at={RAQ - 4} tap={TAP} />
        </div>
      ) : null}
      {f >= CARD ? <AbsoluteFill style={{background: 'rgba(11,18,38,0.82)'}} /> : null}
      <AliXatosiCard at={CARD} n={7} mistake="Tovushni yozdi" wrong="Witfeld" right="Whitfield" fix="ism aytilsa, harf-harf yoz" episode="7-QISM" top={420} />
      <DuckedSfx name="whoosh" at={TEASE} gainDb={-14} />
      <DuckedSfx name="pop" at={HARF - 2} gainDb={-16} />
      <DuckedSfx name="pop" at={RAQ - 2} gainDb={-16} />
      <DuckedSfx name="bubble_pop" at={HARF + 6} gainDb={-16} />
      <DuckedSfx name="pop" at={TAP} gainDb={-14} />
      <DuckedSfx name="stamp" at={CARD} gainDb={-10} />
    </AbsoluteFill>
  );
};
