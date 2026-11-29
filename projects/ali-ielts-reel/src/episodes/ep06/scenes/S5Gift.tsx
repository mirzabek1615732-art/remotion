import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {AliCharacter, EXPRESSIONS, mixExpression, mixPose, POSES, type Expression, type Pose} from '../../../components/AliCharacter';
import {CameraMovement} from '../../../components/CameraMovement';
import {GiftBox, HeadphonesProp, LightBeams, NoteCard, Sparkles, TitledBook} from '../../../components/Festive';
import {mixQorboboFace, mixQorboboPose, QORBOBO_FACES, QORBOBO_POSES, QorboboCharacter, type QorboboFace, type QorboboPose} from '../../../components/QorboboCharacter';
import {EASE, pop, track, tween} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {F, FestiveRoom} from './common';

const A = {x: 280, y: 1840, s: 1.15};
const BOX = {x: 690, y: 1770, s: 0.95};
const Q = {x: 960, y: 1860, s: 1.0};
// Ali's raised right hand (pose armR [150, 10]) in scene space; the stack balances on it
const HAND = {x: A.x + 165 * A.s, y: A.y - 553 * A.s};
const BOX_TOP = {x: BOX.x, y: BOX.y - 230 * BOX.s};
/** Qorbobo's hands folded on his belly while he watches. */
const QORBOBO_BASE_HANDS: QorboboPose = {...QORBOBO_POSES.stand, armL: [-20, -110], armR: [-20, -110]};

/** Parabolic flight from the box to a target; returns position, spin and whether it has landed. */
const flight = (f: number, t0: number, t1: number, to: {x: number; y: number}, height = 420, spin = 360) => {
  const p = tween(f, [t0, t1], [0, 1], (t) => t);
  return {
    x: BOX_TOP.x + (to.x - BOX_TOP.x) * p,
    y: BOX_TOP.y + (to.y - BOX_TOP.y) * p - Math.sin(p * Math.PI) * height,
    rot: (1 - p) * spin,
    started: f >= t0,
    landed: f >= t1,
  };
};

/**
 * 0:25 — the box opens in a blaze of light… no certificate. Out jump a grammar book, Reading practice tests and
 * Listening headphones (each lands on Ali), then a note unfolds: "HAR KUNI SHUG‘ULLAN!". Ali goes from ecstatic to
 * devastated one item at a time; Qorbobo beams.
 */
export const S5Gift: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const OCHDI = wordAt(scene, 'l09', 5);
  const CERT = L.l10.localFrom;
  const YOQ = wordAt(scene, 'l10', 3);
  const GRAM = L.l11.localFrom;
  const READ = L.l12.localFrom;
  const LIST = L.l13.localFrom;
  const NOTE = L.l14.localFrom;
  const HAR = wordAt(scene, 'l14', 3);
  const end = scene.durationInFrames;

  const book = flight(f, GRAM - 2, GRAM + 12, {x: HAND.x, y: HAND.y - 105}, 460, 720);
  const read = flight(f, READ - 2, READ + 12, {x: HAND.x + 10, y: HAND.y - 322}, 380, -720);
  const phones = flight(f, LIST - 2, LIST + 14, {x: A.x, y: A.y - 610 * A.s}, 360, 300);
  const lid = tween(f, [OCHDI - 2, OCHDI + 8], [0, 1], EASE.out);
  const beams = tween(f, [OCHDI, OCHDI + 6], [0, 1]) * (1 - tween(f, [YOQ, YOQ + 12], [0, 0.6]));
  // the stack wobbles on Ali's hand after each landing
  const wob = (t: number) => (f >= t ? Math.exp(-(f - t) / 9) * Math.sin((f - t) / 2) * 10 : 0);
  const stackRot = wob(book.landed ? GRAM + 12 : 1e9) + wob(read.landed ? READ + 12 : 1e9) * 1.4;

  const pose = track<Pose>(
    f,
    [
      {at: 0, v: {...POSES.stand, bodyTilt: 8, armL: [40, 40], armR: [70, 20], lookX: 0.9, lookY: 0.6, headTilt: 10}},
      {at: OCHDI - 6, v: {...POSES.stand, bodyTilt: 10, armL: [80, -10], armR: [90, -20], lookX: 1, lookY: 0.7, headTilt: 12}, dur: 5},
      {at: OCHDI + 1, v: {...POSES.armsUpShock, bodyTilt: -6, armL: [140, 20], armR: [140, 20], lookX: 0.6, lookY: 0.2, headTilt: -8}, dur: 3},
      {at: CERT, v: {...POSES.stand, bodyTilt: 8, armL: [30, 30], armR: [30, 30], lookX: 0.9, lookY: 0.6, headTilt: 10}, dur: 8},
      {at: YOQ, v: {...POSES.shrug, armL: [60, 75], armR: [60, 75], lookX: 0.2, lookY: 0, headTilt: 0}, dur: 5},
      {at: GRAM + 4, v: {...POSES.stand, armL: [20, 40], armR: [150, 10], lookX: 0.7, lookY: -0.7, headTilt: 8}, dur: 6},
      {at: READ + 12, v: {...POSES.stand, bodyTilt: -5, bodyY: 8, armL: [40, 40], armR: [150, 10], lookX: 0.7, lookY: -0.8, headTilt: 10}, dur: 4},
      {at: LIST + 14, v: {...POSES.stand, bodyTilt: -2, bodyY: 12, armL: [10, 10], armR: [150, 10], lookX: 0, lookY: -0.4, headTilt: -6}, dur: 6},
      {at: HAR, v: {...POSES.stand, bodyY: 16, armL: [6, 6], armR: [150, 10], lookX: 0.4, lookY: -1, headTilt: -4}, dur: 8},
    ],
    mixPose,
  );
  const expr = track<Expression>(
    f,
    [
      {at: 0, v: EXPRESSIONS.excited},
      {at: OCHDI, v: EXPRESSIONS.ecstatic, dur: 3},
      {at: CERT, v: mixExpression(EXPRESSIONS.ecstatic, EXPRESSIONS.suspicious, 0.4), dur: 8},
      {at: YOQ, v: EXPRESSIONS.blank, dur: 4},
      {at: GRAM + 12, v: mixExpression(EXPRESSIONS.blank, EXPRESSIONS.sheepish, 0.6), dur: 6},
      {at: READ + 12, v: EXPRESSIONS.disappointed, dur: 6},
      {at: LIST + 14, v: mixExpression(EXPRESSIONS.disappointed, EXPRESSIONS.devastated, 0.6), dur: 6},
      {at: HAR, v: EXPRESSIONS.devastated, dur: 8},
    ],
    mixExpression,
  );
  const qpose = track<QorboboPose>(
    f,
    [
      {at: 0, v: {...QORBOBO_BASE_HANDS, lookX: -0.9, lookY: 0.4, headTilt: -4}},
      {at: GRAM, v: {...QORBOBO_BASE_HANDS, lookX: -1, lookY: -0.2, headTilt: 6}, dur: 8},
      {at: NOTE, v: {...QORBOBO_POSES.explain, armR: [150, 10], lookX: -0.6, lookY: -0.6, headTilt: -6}, dur: 8},
    ],
    mixQorboboPose,
  );
  const qface = track<QorboboFace>(
    f,
    [
      {at: 0, v: QORBOBO_FACES.proud},
      {at: YOQ, v: mixQorboboFace(QORBOBO_FACES.proud, QORBOBO_FACES.jolly, 0.6), dur: 6},
      {at: NOTE, v: QORBOBO_FACES.jolly, dur: 6},
    ],
    mixQorboboFace,
  );
  const cert = pop(f, CERT + 4, 30, {damping: 11, stiffness: 200});
  const stamp = pop(f, YOQ, 30, {damping: 9, stiffness: 300});
  const certOut = tween(f, [YOQ + 10, YOQ + 18], [0, 1], EASE.in);
  const noteRise = tween(f, [NOTE, NOTE + 18], [0, 1], EASE.out);
  const unfold = tween(f, [HAR - 4, HAR + 6], [0, 1], EASE.back);
  return (
    <AbsoluteFill style={{background: COLORS.navy}}>
      <CameraMovement
        focus={[540, 1300]}
        keys={[{f: 0, zoom: 1.12, y: 40}, {f: OCHDI, zoom: 1.0, y: 0, ease: EASE.power4Out}, {f: GRAM, zoom: 1.04}, {f: NOTE, zoom: 1.08, y: 30}, {f: end, zoom: 1.02, y: 0}]}
        shakes={[{from: OCHDI, duration: 8, amplitude: 9}]}
      >
        <Stage>
          <FestiveRoom t={f} id="s5" pan={-10} windowX={560} windowY={760} treeX={100} treeScale={0.75} glow={1} warm={0.5 + 0.4 * beams} />
          <rect x={-200} y={-200} width={1480} height={2320} fill="#FFF7CC" opacity={0.35 * beams * (f < OCHDI + 6 ? 1 : 0.5)} />
          <g transform={`translate(${BOX_TOP.x} ${BOX_TOP.y})`}>
            <LightBeams t={f} intensity={beams} />
          </g>
          <QorboboCharacter x={Q.x} y={Q.y} scale={Q.s} pose={qpose} face={qface} />
          <AliCharacter x={A.x} y={A.y} scale={A.s} pose={pose} expression={expr} handL="open" handR="open" headphones={phones.landed} shadow={1} />
          <g transform={`translate(${BOX.x} ${BOX.y}) scale(${BOX.s})`}>
            <GiftBox id="s5box" lid={lid} glow={0.4 + 0.6 * beams} shake={f < OCHDI - 2 ? 1 : 0} t={f} />
          </g>
          {/* certificate thought bubble — stamped "YO‘Q" */}
          {cert > 0.01 && certOut < 1 ? (
            <g transform={`translate(420 ${820 - certOut * 60}) scale(${cert * (1 - certOut * 0.6)})`} opacity={1 - certOut}>
              <circle cx={-110} cy={250} r={18} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} />
              <circle cx={-80} cy={200} r={26} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={5} />
              <ellipse rx={260} ry={170} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={7} />
              <rect x={-180} y={-110} width={360} height={220} rx={10} fill="#FEF3C7" stroke={COLORS.ink} strokeWidth={6} />
              <text y={-56} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill={COLORS.navy}>
                CERTIFICATE
              </text>
              <text y={34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} fill="#B45309">
                8.0
              </text>
              <circle cx={130} cy={70} r={26} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={4} />
              {stamp > 0.01 ? (
                <g transform={`scale(${1.6 - 0.6 * Math.min(1, stamp)}) rotate(-12)`} opacity={Math.min(1, stamp * 2)}>
                  <rect x={-170} y={-62} width={340} height={124} rx={14} fill="none" stroke={COLORS.red} strokeWidth={14} />
                  <text y={34} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={96} fill={COLORS.red}>
                    YO‘Q!
                  </text>
                </g>
              ) : null}
            </g>
          ) : null}
          {/* the gifts fly out of the box */}
          {book.started ? (
            <g transform={book.landed ? `rotate(${stackRot} ${HAND.x} ${HAND.y})` : undefined}>
              <g transform={`translate(${book.x} ${book.y}) rotate(${book.rot}) scale(0.62)`}>
                <TitledBook title="GRAMMAR" sub="IN USE" color={COLORS.blue} />
              </g>
              {read.started ? (
                <g transform={`translate(${read.x} ${read.y}) rotate(${read.rot + 4}) scale(0.6)`}>
                  <TitledBook title="READING" sub="PRACTICE TESTS" color={COLORS.green} w={240} h={360} />
                </g>
              ) : null}
            </g>
          ) : null}
          {phones.started && !phones.landed ? (
            <g transform={`translate(${phones.x} ${phones.y}) rotate(${phones.rot}) scale(${0.8 * A.s})`}>
              <HeadphonesProp />
            </g>
          ) : null}
          {/* the note */}
          {noteRise > 0 ? (
            <g transform={`translate(${BOX_TOP.x + (540 - BOX_TOP.x) * noteRise} ${BOX_TOP.y + (640 - BOX_TOP.y) * noteRise + Math.sin(f / 8) * 8}) rotate(${(1 - unfold) * 10 - 3})`}>
              <Sparkles t={f} count={10} r={480} seed="nt" color={COLORS.yellow} />
              <NoteCard lines={['HAR KUNI', 'SHUG‘ULLAN!']} unfold={unfold} />
            </g>
          ) : null}
        </Stage>
      </CameraMovement>
      <DuckedSfx name="box_open" at={OCHDI - 3} gainDb={-9} />
      <DuckedSfx name="stamp" at={YOQ} gainDb={-10} />
      <DuckedSfx name="boing" at={GRAM + 10} gainDb={-12} />
      <DuckedSfx name="card_flip" at={READ + 10} gainDb={-8} />
      <DuckedSfx name="pop" at={LIST + 13} gainDb={-10} />
      <DuckedSfx name="magic_sparkle" at={NOTE} gainDb={-12} />
      <DuckedSfx name="ding" at={HAR} gainDb={-10} />
    </AbsoluteFill>
  );
};
