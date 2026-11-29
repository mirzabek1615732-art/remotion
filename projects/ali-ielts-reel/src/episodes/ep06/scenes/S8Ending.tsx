import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {AnimatedText} from '../../../components/AnimatedText';
import {CameraMovement} from '../../../components/CameraMovement';
import {Firework, GoldenEight, PhoneIcon, Snowfall} from '../../../components/Festive';
import {Confetti} from '../../../components/Particles';
import {Desk, Lamp} from '../../../components/Props';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {At, Stage} from '../../../scenes/Stage';
import {ChoiceCard, F, FestiveRoom, FollowButton} from './common';

/** Open book lying on the desk; `flip` 0…1 turns a page. Origin = spine bottom. */
const OpenBook: React.FC<{flip: number}> = ({flip}) => (
  <g>
    <path d="M -230 0 Q -120 -30 0 0 L 0 -150 Q -120 -180 -230 -150 Z" fill="#FFFBEB" stroke={COLORS.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 230 0 Q 120 -30 0 0 L 0 -150 Q 120 -180 230 -150 Z" fill="#FFFBEB" stroke={COLORS.ink} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <line x1={-200} x2={-30} y1={-120 + i * 28} y2={-116 + i * 28} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
        <line x1={30} x2={200} y1={-116 + i * 28} y2={-120 + i * 28} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
    <text x={-115} y={-128} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={22} fill={COLORS.blue}>
      GRAMMAR
    </text>
    {flip > 0 && flip < 1 ? <path d={`M 0 0 L 0 -150 Q ${230 * Math.cos(flip * Math.PI) * 0.5} ${-190} ${230 * Math.cos(flip * Math.PI)} -150 L ${230 * Math.cos(flip * Math.PI)} 0 Z`} fill="#FEF3C7" stroke={COLORS.ink} strokeWidth={5} /> : null}
  </g>
);

/**
 * 0:53 — "IELTS balini sovg‘a qilib bo‘lmaydi. Uni mehnat bilan olish kerak!": Ali studying under the lights, a
 * 7-day streak fills up. Then the question with two cards (TELEFON / IELTS 8.0), the school sign-off and follow
 * tap; the last frames return to the empty room so the reel loops into its opening.
 */
export const S8Ending: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const MEHNAT = wordAt(scene, 'l17', 1);
  const Q = L.l18.localFrom - 4;
  const TEL = wordAt(scene, 'l18', 4);
  const IELTS = wordAt(scene, 'l18', 6);
  const CARD = L.l18.localTo + 4;
  const end = scene.durationInFrames;
  const LOOP = end - 9;

  if (f < Q) {
    // ---------------- the study montage
    const pose = track<Pose>(
      f,
      [
        {at: 0, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookY: 0.9, lookX: 0, headTilt: 6}},
        {at: MEHNAT, v: {...POSES.writing, armL: [-14, -100], armR: [40, -150], lookY: 0.2, lookX: 0.3, headTilt: -4}, dur: 6},
        {at: MEHNAT + 24, v: {...POSES.writing, armL: [-14, -100], armR: [-8, -95], lookY: 0.9, lookX: 0, headTilt: 6}, dur: 6},
      ],
      mixPose,
    );
    const expr = track<Expression>(
      f,
      [
        {at: 0, v: EXPRESSIONS.focused},
        {at: MEHNAT, v: EXPRESSIONS.motivated, dur: 6},
        {at: MEHNAT + 24, v: mixExpression(EXPRESSIONS.focused, EXPRESSIONS.proud, 0.4), dur: 6},
      ],
      mixExpression,
    );
    const flipT = (f % 40) / 12;
    return (
      <AbsoluteFill style={{background: COLORS.navy}}>
        <CameraMovement focus={[540, 1300]} keys={[{f: 0, zoom: 1.12, y: 30}, {f: Q, zoom: 1.0, y: 0, ease: EASE.inOut}]}>
          <Stage>
            <FestiveRoom t={f} id="s8a" pan={-f * 0.3} windowX={540} windowY={760} treeX={940} warm={1} />
            <Lamp x={140} y={1380} on={1} />
            <AliCharacter x={430} y={1830} scale={1.2} pose={pose} expression={expr} handL="open" handR={f >= MEHNAT && f < MEHNAT + 24 ? 'fist' : 'open'} itemR={f >= MEHNAT && f < MEHNAT + 24 ? 'none' : 'pen'} headphones shadow={0} />
            <Desk x={540} y={1400} width={1000} toFloor />
            <g transform="translate(780 1404) scale(0.72)">
              <OpenBook flip={flipT < 1 ? flipT : 0} />
            </g>
            {/* 7-day streak */}
            {f >= MEHNAT - 4 ? (
              <g transform={`translate(540 600) scale(${pop(f, MEHNAT - 4, 30)})`}>
                <rect x={-450} y={-90} width={900} height={180} rx={36} fill={COLORS.navy} opacity={0.85} stroke={COLORS.ink} strokeWidth={6} />
                <text y={-44} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={COLORS.yellow}>
                  HAR KUNI · 7 KUN
                </text>
                {Array.from({length: 7}).map((_, i) => {
                  const on = f >= MEHNAT + 2 + i * 5;
                  return (
                    <g key={i} transform={`translate(${-330 + i * 110} 30) scale(${on ? pop(f, MEHNAT + 2 + i * 5, 30, {damping: 9, stiffness: 260}) * 0.2 + 0.8 : 0.8})`}>
                      <circle r={40} fill={on ? COLORS.green : '#334155'} stroke={COLORS.ink} strokeWidth={5} />
                      {on ? <path d="M -16 2 L -4 14 L 18 -12" stroke={COLORS.white} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <text y={12} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={32} fill="#94A3B8">{i + 1}</text>}
                    </g>
                  );
                })}
              </g>
            ) : null}
          </Stage>
        </CameraMovement>
        <At x={540} y={235}>
          {f < MEHNAT - 6 ? <AnimatedText text={'SEHRLI|YO‘L YO‘Q...'} from={L.l16.localFrom} stagger={4} entrance="drop" size={110} accentWords={['YO‘Q...']} accent={COLORS.yellow} rotate={-2} exitAt={MEHNAT - 12} /> : <AnimatedText text={'FAQAT|MEHNAT!'} from={MEHNAT - 4} stagger={5} entrance="slam" size={124} accentWords={['MEHNAT!']} accent={COLORS.green} rotate={-3} />}
        </At>
        {Array.from({length: 3}).map((_, i) => (
          <DuckedSfx key={i} name="tick" at={MEHNAT + 2 + i * 10} gainDb={-18} />
        ))}
      </AbsoluteFill>
    );
  }

  // ---------------- the question, then the sign-off
  const tel = pop(f, TEL - 2, 30, {damping: 11, stiffness: 190});
  const ie = pop(f, IELTS - 2, 30, {damping: 11, stiffness: 190});
  const yoki = pop(f, wordAt(scene, 'l18', 5) - 2, 30, {damping: 9, stiffness: 260});
  const signOff = f >= CARD;
  const loopOut = tween(f, [LOOP, end], [0, 1], EASE.inOut);
  const pose = track<Pose>(
    f,
    [
      {at: Q, v: {...POSES.pointAtViewer, lookX: 0, lookY: 0}},
      {at: TEL, v: {...POSES.stand, armL: [100, 30], armR: [20, 30], lookX: -0.8, lookY: -0.5, headTilt: -6}, dur: 6},
      {at: IELTS, v: {...POSES.stand, armL: [20, 30], armR: [100, 30], lookX: 0.8, lookY: -0.5, headTilt: 6}, dur: 6},
      {at: L.l18.localTo - 6, v: {...POSES.pointAtViewer, lookX: 0, lookY: 0}, dur: 6},
    ],
    mixPose,
  );
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      {!signOff ? (
        <CameraMovement focus={[540, 1100]} keys={[{f: Q, zoom: 1.08}, {f: Q + 10, zoom: 1.0, ease: EASE.out}, {f: CARD, zoom: 1.04}]}>
          <Stage>
            <BurstBackground id="s8b" a="#3B82F6" b="#1E3A8A" cy={1000} />
            <Snowfall t={f} count={40} seed="s8b" opacity={0.6} />
            {tel > 0.01 ? (
              <g transform={`translate(290 ${1000 + Math.sin(f / 9) * 8}) scale(${tel}) rotate(${-4 + (1 - tel) * -10})`}>
                <ChoiceCard label="TELEFON" color={COLORS.blue} letter="A">
                  <g transform="scale(1.5)">
                    <PhoneIcon t={f} />
                  </g>
                </ChoiceCard>
              </g>
            ) : null}
            {ie > 0.01 ? (
              <g transform={`translate(790 ${1000 + Math.sin(f / 9 + 1) * 8}) scale(${ie}) rotate(${4 + (1 - ie) * 10})`}>
                <ChoiceCard label="IELTS 8.0" color="#B45309" letter="B">
                  <GoldenEight t={f} scale={0.55} />
                </ChoiceCard>
              </g>
            ) : null}
            {yoki > 0.01 ? (
              <g transform={`translate(540 1000) scale(${yoki})`}>
                <circle r={74} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={8} />
                <text y={16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={COLORS.navy}>
                  YOKI
                </text>
              </g>
            ) : null}
            <AliCharacter x={540} y={1980} scale={1.15} pose={pose} expression={f >= IELTS ? EXPRESSIONS.confident : EXPRESSIONS.excited} handL="open" handR="point" headphones />
          </Stage>
        </CameraMovement>
      ) : (
        <AbsoluteFill>
          {/* sign-off over the opening room, so the end flows back into the first frame */}
          <Stage>
            <FestiveRoom t={f} id="s8c" pan={0} windowX={720} windowY={840} treeX={890} />
            <rect width={1080} height={1920} fill={COLORS.navy} opacity={0.72 * (1 - loopOut)} />
            <g opacity={1 - loopOut}>
              <Firework t={f - CARD - 2} color={COLORS.yellow} r={220} seed="fa" />
              <g transform="translate(220 1100)">
                <Firework t={f - CARD - 10} color="#F472B6" r={160} seed="fb" />
              </g>
              <g transform="translate(860 1200)">
                <Firework t={f - CARD - 16} color="#38BDF8" r={180} seed="fc" />
              </g>
              <Confetti at={CARD} count={50} />
            </g>
          </Stage>
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', opacity: (1 - loopOut) * pop(f, CARD, 30, {damping: 14, stiffness: 160}), transform: `scale(${0.85 + 0.15 * pop(f, CARD, 30, {damping: 14, stiffness: 160})})`}}>
            <div style={{background: 'rgba(15,23,42,0.9)', borderRadius: 28, padding: '28px 40px', border: `4px solid ${COLORS.yellow}`}}>
              <Img src={staticFile('brand/logo-watermark.png')} style={{width: 560, display: 'block'}} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', opacity: 1 - loopOut}}>
            <AnimatedText text={'ALI BILAN|IELTS O‘RGAN!'} from={CARD + 6} stagger={4} entrance="pop" size={92} accentWords={['IELTS']} accent={COLORS.yellow} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1110, display: 'flex', justifyContent: 'center', opacity: 1 - loopOut}}>
            <FollowButton f={f} at={CARD + 14} tap={CARD + 30} />
          </div>
        </AbsoluteFill>
      )}
      <At x={540} y={235}>
        {f < TEL - 2 ? <AnimatedText text={'SEN QORBOBODAN|NIMA SO‘RARDING?'} from={Q + 4} stagger={3} entrance="pop" size={84} accentWords={['QORBOBODAN']} accent={COLORS.yellow} /> : f < CARD ? <AnimatedText text={'TELEFONMI YOKI|IELTS 8.0?'} from={TEL - 2} stagger={Math.max(3, Math.round((IELTS - TEL) / 2))} entrance="pop" size={100} accentWords={['IELTS', '8.0?']} accent={COLORS.yellow} /> : null}
      </At>
      {f >= L.l18.localTo - 4 && f < CARD ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `scale(${pop(f, L.l18.localTo - 4, 30)}) rotate(-3deg)`, background: COLORS.white, color: COLORS.navy, border: `6px solid ${COLORS.navy}`, borderRadius: 30, padding: '12px 34px', fontFamily: F, fontWeight: 900, fontSize: 48, boxShadow: '6px 8px 0 rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>IZOHLARDA YOZ: A YOKI B?</div>
        </div>
      ) : null}
      <DuckedSfx name="pop" at={TEL - 2} gainDb={-16} />
      <DuckedSfx name="pop" at={IELTS - 2} gainDb={-16} />
      <DuckedSfx name="fireworks_far" at={CARD} gainDb={-8} />
      <DuckedSfx name="pop" at={CARD + 30} gainDb={-14} />
    </AbsoluteFill>
  );
};
