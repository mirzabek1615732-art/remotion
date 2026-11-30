import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {AudioOffset, EpisodeAudioProvider, MusicBed, Narration, type Stem} from '../../audio/EpisodeAudio';
import {EpisodeSubtitles} from '../../components/EpisodeSubtitles';
import {SceneTransition, type TransitionKind} from '../../components/SceneTransition';
import {MockTestTag} from '../../components/SeriesCards';
import {SchoolWatermark} from '../../components/Watermark';
import {loadFonts} from '../../fonts';
import {COLORS} from '../../theme';
import type {TLScene} from '../buildTimeline';
import {S1Hook} from './scenes/S1Hook';
import {S2Form} from './scenes/S2Form';
import {S3Trap} from './scenes/S3Trap';
import {S4Cost} from './scenes/S4Cost';
import {S5Reveal} from './scenes/S5Reveal';
import {S6Nuance} from './scenes/S6Nuance';
import {S7Improve} from './scenes/S7Improve';
import {S8Ending} from './scenes/S8Ending';
import {EP07} from './timeline';

loadFonts();

const SCENES: Record<string, React.FC<{scene: TLScene}>> = {
  hook: S1Hook,
  form: S2Form,
  trap: S3Trap,
  cost: S4Cost,
  reveal: S5Reveal,
  nuance: S6Nuance,
  improve: S7Improve,
  ending: S8Ending,
};

/** Drawn transitions only at story turns: the lesson starts, the practice starts, the ending. */
const TRANSITIONS: Record<string, {kind: TransitionKind; color: string; color2?: string}> = {
  reveal: {kind: 'circle', color: '#C7D2B5', color2: COLORS.white},
  improve: {kind: 'shutter', color: COLORS.green, color2: COLORS.yellow},
  ending: {kind: 'shutter', color: COLORS.blue, color2: COLORS.yellow},
};

/** Caption band per scene: below every face (nuance sits higher because both characters stand low there). */
const CAPTION_TOP: Record<string, number> = {hook: 1460, form: 1460, trap: 1460, cost: 1300, reveal: 1460, nuance: 1260, improve: 1460, ending: 1460};
const subtitleTop = (f: number) => {
  const s = EP07.scenes.find((x) => f >= x.from && f < x.from + x.durationInFrames);
  return s ? CAPTION_TOP[s.id] : 1460;
};
const sc = (id: string) => EP07.scenes.find((s) => s.id === id)!;

export type Ep07Props = {stem: Stem};

export const Ep07AliListening2: React.FC<Ep07Props> = ({stem}) => {
  const spans = EP07.lines.filter((l) => !l.placeholder).map((l) => ({from: l.from, to: l.from + l.durationInFrames}));
  const clips = EP07.lines.filter((l) => l.file).map((l) => ({from: l.from, durationInFrames: l.durationInFrames, src: l.file as string}));
  const cost = sc('cost');
  const reveal = sc('reveal');
  const total = EP07.durationInFrames;
  const MAIN_FRAMES = 60 * 30; // music_main.wav is 60 s
  return (
    <EpisodeAudioProvider spans={spans} stem={stem}>
      <AbsoluteFill style={{background: COLORS.navy}}>
        {EP07.scenes.map((s) => {
          const C = SCENES[s.id];
          return (
            <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={`scene:${s.id}`}>
              <AudioOffset offset={s.from}>
                <C scene={s} />
              </AudioOffset>
            </Sequence>
          );
        })}
        {/* designed text replaces captions for: the final question (headline + cards) and the next-episode card */}
        <EpisodeSubtitles lines={EP07.lines} hideIds={['l10', 'l11']} top={subtitleTop} />
        {EP07.scenes.map((s) => {
          const t = TRANSITIONS[s.id];
          return t ? <SceneTransition key={`t-${s.id}`} at={s.from} kind={t.kind} color={t.color} color2={t.color2} half={6} /> : null;
        })}
        <Narration clips={clips} />
        {/* main bed until the cost; the tension bed under the lost marks; main bed again from the lesson to the end */}
        <MusicBed src="audio/norm/music_main.wav" durationInFrames={cost.from + 6} fadeOut={10} />
        <MusicBed src="audio/norm/music_tension.wav" from={cost.from} durationInFrames={cost.durationInFrames + 8} fadeIn={4} fadeOut={10} extraDb={-2} />
        <MusicBed src="audio/norm/music_main.wav" from={reveal.from} durationInFrames={total - reveal.from} trimBefore={Math.max(0, MAIN_FRAMES - (total - reveal.from))} fadeIn={16} fadeOut={24} />
        <MockTestTag />
        <SchoolWatermark />
      </AbsoluteFill>
    </EpisodeAudioProvider>
  );
};

export const EP07_DURATION = EP07.durationInFrames;
