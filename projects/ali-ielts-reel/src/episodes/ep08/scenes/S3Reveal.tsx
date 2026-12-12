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
import {F, talkAmount} from './common';

const T = {x: 850, y: 1960, s: 1.1};
const CHALK = "'Comic Sans MS', cursive";

/**
 * 0:10 — Ustoz at the board. Step 1: plan four paragraphs (INTRO / BODY 1 / BODY 2 / XULOSA, with rough word
 * counts adding up to 260). Step 2: every body paragraph = idea + explanation + example, written out in English.
 */
export const S3Reveal: React.FC<{scene: TLScene}> = ({scene}) => {
  const f = useCurrentFrame();
  const L = scene.lines;
  const BIR = wordAt(scene, 't02', 0);
  const REJA = wordAt(scene, 't02', 1);
  const TORT = wordAt(scene, 't02', 3);
  const IKKI = wordAt(scene, 't02', 5);
  const FIKR = wordAt(scene, 't02', 8);
  const IZOH = wordAt(scene, 't02', 9);
  const MISOL = wordAt(scene, 't02', 11);
  const SAVE = wordAt(scene, 't02', 10);
  const end = scene.durationInFrames;
  const face = track<TeacherFace>(
    f,
    [
      {at: 0, v: TEACHER_FACES.neutral},
      {at: BIR, v: TEACHER_FACES.kind, dur: 6},
      {at: IKKI, v: mixFace(TEACHER_FACES.kind, TEACHER_FACES.stern, 0.3), dur: 6},
    ],
    mixFace,
  );
  const pointing = (f >= REJA - 2 && f < IKKI - 4) || (f >= FIKR - 4);
  const paras = [
    {t: 'INTRO', n: '~40', at: TORT - 2},
    {t: 'BODY 1', n: '~90', at: TORT + 2},
    {t: 'BODY 2', n: '~90', at: TORT + 6},
    {t: 'XULOSA', n: '~40', at: TORT + 10},
  ];
  const parts = [
    {k: 'FIKR', c: COLORS.yellow, en: 'Online lessons save time.', at: FIKR},
    {k: 'IZOH', c: '#60A5FA', en: 'Students do not travel.', at: IZOH},
    {k: 'MISOL', c: '#4ADE80', en: 'For example, I save 2 hours a day.', at: MISOL},
  ];
  const steps = [
    {at: BIR, n: '1', text: 'REJA: 4 PARAGRAF'},
    {at: IKKI, n: '2', text: 'FIKR + IZOH + MISOL'},
  ];
  return (
    <AbsoluteFill style={{background: '#C7D2B5'}}>
      <CameraMovement focus={[540, 700]} keys={[{f: 0, zoom: 1.0}, {f: TORT, zoom: 1.05, ease: EASE.inOut}, {f: end, zoom: 1.03}]}>
        <Stage>
          <Classroom />
          <rect x={92} y={442} width={896} height={516} rx={6} fill="#1F3B2D" />
          <text x={540} y={500} textAnchor="middle" fontFamily={CHALK} fontSize={34} fill="#E5E7EB" opacity={0.85}>
            Task 2: Online study — agree or disagree?
          </text>
          {/* step 1: the 4-paragraph plan */}
          {paras.map((p, i) => {
            const s = pop(f, p.at, 30, {damping: 10, stiffness: 220});
            if (s <= 0.01) return null;
            const x = 124 + i * 212 + 98;
            return (
              <g key={p.t} transform={`translate(${x} 600) scale(${s})`}>
                <rect x={-98} y={-52} width={196} height={104} rx={14} fill="none" stroke={COLORS.yellow} strokeWidth={5} strokeDasharray={i === 1 || i === 2 ? '0' : '12 6'} />
                <text y={-4} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={34} fill={COLORS.white}>
                  {p.t}
                </text>
                <text y={36} textAnchor="middle" fontFamily={CHALK} fontSize={28} fill={COLORS.yellow}>
                  {p.n} so‘z
                </text>
              </g>
            );
          })}
          {f >= TORT + 14 ? (
            <text x={868} y={690} textAnchor="end" fontFamily={CHALK} fontSize={32} fill={COLORS.yellow} opacity={Math.min(1, (f - TORT - 14) / 6)}>
              = 260 so‘z
            </text>
          ) : null}
          {/* step 2: inside every body paragraph */}
          {parts.map((p, i) => {
            const s = pop(f, p.at - 2, 30, {damping: 11, stiffness: 220});
            if (s <= 0.01) return null;
            const y = 760 + i * 62;
            return (
              <g key={p.k} transform={`translate(${130 + (1 - s) * -40} ${y})`} opacity={Math.min(1, s * 2)}>
                <rect x={0} y={-30} width={130} height={48} rx={12} fill={p.c} />
                <text x={65} y={6} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={28} fill={COLORS.navy}>
                  {p.k}
                </text>
                <text x={150} y={6} fontFamily={CHALK} fontSize={36} fill="#F8FAFC">
                  {p.en}
                </text>
              </g>
            );
          })}
          <TeacherCharacter x={T.x} y={T.y} scale={T.s} face={face} lookX={pointing ? -0.8 : -0.2} lookY={pointing ? -0.6 : 0.1} headTilt={pointing ? -4 : 2} talk={talkAmount(f, [L.t02])} armR={pointing ? 'point' : 'down'} armL="hip" />
        </Stage>
      </CameraMovement>
      <div style={{position: 'absolute', left: 44, top: 996, width: 700, display: 'flex', flexDirection: 'column', gap: 12}}>
        {steps.map((s, i) => {
          const p = pop(f, s.at - 2, 30, {damping: 12, stiffness: 200});
          if (p <= 0.01) return null;
          const active = i === 0 ? f < IKKI : f >= IKKI;
          return (
            <div key={s.n} style={{display: 'flex', alignItems: 'center', gap: 14, transform: `translateX(${(1 - p) * -80}px)`, opacity: Math.min(1, p * 2) * (active ? 1 : 0.75)}}>
              <div style={{width: 64, height: 64, borderRadius: 32, background: active ? COLORS.yellow : COLORS.white, border: `5px solid ${COLORS.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 900, fontSize: 38, color: COLORS.navy, flex: 'none'}}>{s.n}</div>
              <div style={{background: COLORS.white, border: `5px solid ${COLORS.ink}`, borderRadius: 18, padding: '8px 18px', fontFamily: F, fontWeight: 900, fontSize: 40, color: COLORS.navy, boxShadow: '4px 6px 0 rgba(0,0,0,0.25)'}}>{s.text}</div>
            </div>
          );
        })}
      </div>
      {f >= SAVE ? (
        <div style={{position: 'absolute', left: 250, top: 1190, transform: `rotate(-6deg) scale(${pop(f, SAVE, 30, {damping: 8, stiffness: 260})})`, display: 'flex', alignItems: 'center', gap: 12, background: COLORS.red, border: `6px solid ${COLORS.ink}`, borderRadius: 18, padding: '8px 22px 8px 14px', boxShadow: '5px 7px 0 rgba(0,0,0,0.35)'}}>
          <svg width={36} height={48} viewBox="0 0 36 48">
            <path d="M 3 3 L 33 3 L 33 45 L 18 34 L 3 45 Z" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} strokeLinejoin="round" />
          </svg>
          <div style={{fontFamily: F, fontWeight: 900, fontSize: 44, color: COLORS.white, whiteSpace: 'nowrap'}}>SAQLAB QO‘Y!</div>
        </div>
      ) : null}
      <DuckedSfx name="ding" at={BIR - 2} gainDb={-16} />
      <DuckedSfx name="card_flip" at={TORT - 2} gainDb={-18} />
      <DuckedSfx name="ding" at={IKKI - 2} gainDb={-16} />
      <DuckedSfx name="pencil_scribble" at={FIKR - 2} gainDb={-20} />
      <DuckedSfx name="stamp" at={SAVE} gainDb={-14} />
    </AbsoluteFill>
  );
};
