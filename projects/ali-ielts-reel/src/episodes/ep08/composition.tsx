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
import {S2Clash} from './scenes/S2Clash';
import {S3Reveal} from './scenes/S3Reveal';
import {S4Padding} from './scenes/S4Padding';
import {S5Improve} from './scenes/S5Improve';
import {S6Ending} from './scenes/S6Ending';
import {EP08} from './timeline';

loadFonts();

const SCENES: Record<string, React.FC<{scene: TLScene}>> = {
  hook: S1Hook,
  clash: S2Clash,
  reveal: S3Reveal,
  padding: S4Padding,
  improve: S5Improve,
  ending: S6Ending,
};

/** Drawn transitions only at story turns: the lesson, the practice, the ending. */
const TRANSITIONS: Record<string, {kind: TransitionKind; color: string; color2?: string}> = {
  reveal: {kind: 'circle', color: '#C7D2B5', color2: COLORS.white},
  improve: {kind: 'shutter', color: COLORS.green, color2: COLORS.yellow},
  ending: {kind: 'shutter', color: COLORS.blue, color2: COLORS.yellow},
};

/** Caption band per scene, kept off faces: higher in the clash (both characters stand low), lower over the desk where Ali sits behind it. */
const CAPTION_TOP: Record<string, number> = {hook: 1590, clash: 1260, reveal: 1460, padding: 1590, improve: 1590, ending: 1460};
const subtitleTop = (f: number) => {
  const s = EP08.scenes.find((x) => f >= x.from && f < x.from + x.durationInFrames);
  return s ? CAPTION_TOP[s.id] : 1460;
};
const sc = (id: string) => EP08.scenes.find((s) => s.id === id)!;

export type Ep08Props = {stem: Stem};

export const Ep08AliWriting: React.FC<Ep08Props> = ({stem}) => {
  const spans = EP08.lines.filter((l) => !l.placeholder).map((l) => ({from: l.from, to: l.from + l.durationInFrames}));
  const clips = EP08.lines.filter((l) => l.file).map((l) => ({from: l.from, durationInFrames: l.durationInFrames, src: l.file as string}));
  const padding = sc('padding');
  const improve = sc('improve');
  const total = EP08.durationInFrames;
  const MAIN_FRAMES = 60 * 30; // music_main.wav is 60 s
  return (
    <EpisodeAudioProvider spans={spans} stem={stem}>
      <AbsoluteFill style={{background: COLORS.navy}}>
        {EP08.scenes.map((s) => {
          const C = SCENES[s.id];
          return (
            <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={`scene:${s.id}`}>
              <AudioOffset offset={s.from}>
                <C scene={s} />
              </AudioOffset>
            </Sequence>
          );
        })}
        {/* designed text replaces captions for the next-episode card and the final question */}
        <EpisodeSubtitles lines={EP08.lines} hideIds={['l03', 'l04']} top={subtitleTop} />
        {EP08.scenes.map((s) => {
          const t = TRANSITIONS[s.id];
          return t ? <SceneTransition key={`t-${s.id}`} at={s.from} kind={t.kind} color={t.color} color2={t.color2} half={6} /> : null;
        })}
        <Narration clips={clips} />
        {/* main bed until the "very" trick; the tension bed under it; main bed again from the practice to the end */}
        <MusicBed src="audio/norm/music_main.wav" durationInFrames={padding.from + 6} fadeOut={10} />
        <MusicBed src="audio/norm/music_tension.wav" from={padding.from} durationInFrames={padding.durationInFrames + 8} fadeIn={4} fadeOut={10} extraDb={-2} />
        <MusicBed src="audio/norm/music_main.wav" from={improve.from} durationInFrames={total - improve.from} trimBefore={Math.max(0, MAIN_FRAMES - (total - improve.from))} fadeIn={10} fadeOut={20} />
        <MockTestTag />
        <SchoolWatermark />
      </AbsoluteFill>
    </EpisodeAudioProvider>
  );
};

export const EP08_DURATION = EP08.durationInFrames;
