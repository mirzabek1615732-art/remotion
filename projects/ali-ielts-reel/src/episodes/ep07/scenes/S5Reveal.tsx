import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DuckedSfx} from '../../../audio/EpisodeAudio';
import {CameraMovement} from '../../../components/CameraMovement';
import {mixFace, TEACHER_FACES, TeacherCharacter, type TeacherFace} from '../../../components/TeacherCharacter';
import {EASE, pop, track} from '../../../components/anim';
import {COLORS} from '../../../theme';
import {wordAt, type TLScene} from '../../buildTimeline';
import {Stage} from '../../../scenes/Stage';
import {Classroom} from '../../ep05/scenes/common';
import {F, LetterTiles, talkAmount} from './common';

const WHITFIELD = ['W', 'H', 'I', 'T', 'F', 'I', 'E', 'L', 'D'];
const PETTIGREW = ['P', 'E', 'T', 'T', 'I', 'G', 'R', 'E', 'W'];
const T = {x: 850, y: 1960, s: 1.1};

/**
 * 0:27 — Ustoz at the board. W-H-I-T-F-I-E-L-D lights up letter by letter; then the three steps:
 * 1) listen for letters, not the sound; 2) "double T" = TT (P-E-T-T-I-G-R-E-W); 3) don't guess, listen again.
 */
export const S5Reveal: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const BIR = wordAt(scene, 't02', 0);
  const HARF = wordAt(scene, 't02', 1); // "tovushni": the letters start lighting up
  const IKKI = wordAt(scene, 't02', 5);
  const DOUBLE = wordAt(scene, 't02', 6);
  const UCH = wordAt(scene, 't03', 0);
  const QAYTA = wordAt(scene, 't03', 3);
  const SAVE = UCH + 22; // mid-video "saqlab qo‘y" beat on the steps card
  const end = scene.durationInFrames;
  // one letter every 5 frames from "harf-harf"; Pettigrew from "Ikki"
  const lit1 = Math.max(0, Math.min(9, Math.floor((f - HARF + 5) / 5)));
  const lit2 = Math.max(0, Math.min(9, Math.floor((f - IKKI + 5) / 4)));
  const face = track<TeacherFace>(
    f,
    [
      {at: 0, v: TEACHER_FACES.neutral},
      {at: HARF, v: mixFace(TEACHER_FACES.neutral, TEACHER_FACES.stern, 0.4), dur: 6},
      {at: BIR, v: TEACHER_FACES.kind, dur: 8},
      {at: UCH, v: mixFace(TEACHER_FACES.kind, TEACHER_FACES.stern, 0.5), dur: 6},
    ],
    mixFace,
  );
  const pointing = (f >= HARF - 4 && f < BIR) || (f >= IKKI - 4 && f < UCH);
  const steps = [
    {at: BIR, n: '1', text: 'Tovushni emas, HARFLARNI tingla'},
    {at: IKKI, n: '2', text: '"double T" = TT'},
    {at: UCH, n: '3', text: 'Taxmin qilma, QAYTA tingla'},
  ];
  return (
    <AbsoluteFill style={{background: '#C7D2B5'}}>
      <CameraMovement focus={[540, 700]} keys={[{f: 0, zoom: 1.0}, {f: HARF, zoom: 1.05, ease: EASE.inOut}, {f: IKKI, zoom: 1.05}, {f: end, zoom: 1.02}]}>
        <Stage>
          <Classroom />
          {/* cover the ep5 board text with this lesson's content */}
          <rect x={92} y={442} width={896} height={516} rx={6} fill="#1F3B2D" />
          <text x={540} y={520} textAnchor="middle" fontFamily="'Comic Sans MS', cursive" fontSize={50} fill="#E5E7EB" opacity={0.9}>
            Ism aytilsa: harf-harf yoz!
          </text>
          <g transform="translate(540 640)">
            <LetterTiles letters={WHITFIELD} lit={lit1} size={80} pulse={lit1 < 9 && f >= HARF - 5 ? 1 - ((f - HARF + 5) % 5) / 5 : 0} />
          </g>
          {f >= IKKI - 4 ? (
            <g transform="translate(540 820)">
              <LetterTiles letters={PETTIGREW} lit={lit2} size={80} pair={f >= DOUBLE ? [2, 3] : null} pairLabel={f >= DOUBLE ? 'double T = TT' : undefined} pulse={lit2 < 9 ? 1 - ((f - IKKI + 5) % 4) / 4 : 0} />
            </g>
          ) : null}
          <TeacherCharacter x={T.x} y={T.y} scale={T.s} face={face} lookX={pointing ? -0.8 : -0.2} lookY={pointing ? -0.6 : 0.1} headTilt={pointing ? -4 : 2} talk={talkAmount(f, [L.t02, L.t03])} armR={pointing ? 'point' : 'down'} armL="hip" />
          {/* "listen again" replay icon on step 3 */}
          {f >= QAYTA - 2 ? (
            <g transform={`translate(160 ${1300}) scale(${pop(f, QAYTA - 2, 30, {damping: 9, stiffness: 240})}) rotate(${(f - QAYTA) * 4})`}>
              <circle r={70} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={6} />
              <path d="M -30 -12 A 34 34 0 1 1 -22 26" stroke={COLORS.white} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d="M -46 -30 L -30 -12 L -12 -28" stroke={COLORS.white} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ) : null}
        </Stage>
      </CameraMovement>
      {/* numbered steps, left column under the board */}
      <div style={{position: 'absolute', left: 44, top: 996, width: 700, display: 'flex', flexDirection: 'column', gap: 12}}>
        {steps.map((s) => {
          const p = pop(f, s.at - 2, 30, {damping: 12, stiffness: 200});
          if (p <= 0.01) return null;
          const active = (s.n === '1' && f < IKKI) || (s.n === '2' && f >= IKKI && f < UCH) || (s.n === '3' && f >= UCH);
          return (
            <div key={s.n} style={{display: 'flex', alignItems: 'center', gap: 14, transform: `translateX(${(1 - p) * -80}px)`, opacity: Math.min(1, p * 2) * (active ? 1 : 0.75)}}>
              <div style={{width: 64, height: 64, borderRadius: 32, background: active ? COLORS.yellow : COLORS.white, border: `5px solid ${COLORS.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 900, fontSize: 38, color: COLORS.navy, flex: 'none'}}>{s.n}</div>
              <div style={{background: COLORS.white, border: `5px solid ${COLORS.ink}`, borderRadius: 18, padding: '8px 18px', fontFamily: F, fontWeight: 900, fontSize: 38, color: COLORS.navy, boxShadow: '4px 6px 0 rgba(0,0,0,0.25)'}}>{s.text}</div>
            </div>
          );
        })}
      </div>
      {/* mid-video save beat: a bookmark stamp on the steps card */}
      {f >= SAVE ? (
        <div style={{position: 'absolute', left: 250, top: 1262, transform: `rotate(-6deg) scale(${pop(f, SAVE, 30, {damping: 8, stiffness: 260})})`, display: 'flex', alignItems: 'center', gap: 12, background: COLORS.red, border: `6px solid ${COLORS.ink}`, borderRadius: 18, padding: '8px 22px 8px 14px', boxShadow: '5px 7px 0 rgba(0,0,0,0.35)'}}>
          <svg width={36} height={48} viewBox="0 0 36 48">
            <path d="M 3 3 L 33 3 L 33 45 L 18 34 L 3 45 Z" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} strokeLinejoin="round" />
          </svg>
          <div style={{fontFamily: F, fontWeight: 900, fontSize: 44, color: COLORS.white, whiteSpace: 'nowrap'}}>SAQLAB QO‘Y!</div>
        </div>
      ) : null}
      <DuckedSfx name="stamp" at={SAVE} gainDb={-14} />
      <DuckedSfx name="ding" at={BIR - 2} gainDb={-16} />
      <DuckedSfx name="ding" at={IKKI - 2} gainDb={-16} />
      <DuckedSfx name="ding" at={UCH - 2} gainDb={-16} />
    </AbsoluteFill>
  );
};
