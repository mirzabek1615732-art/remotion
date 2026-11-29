import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {AudioOffset, EpisodeAudioProvider, MusicBed, Narration, type Stem} from '../../audio/EpisodeAudio';
import {EpisodeSubtitles} from '../../components/EpisodeSubtitles';
import {SceneTransition, type TransitionKind} from '../../components/SceneTransition';
import {SchoolWatermark} from '../../components/Watermark';
import {loadFonts} from '../../fonts';
import {COLORS} from '../../theme';
import {wordAt, type TLScene} from '../buildTimeline';
import {S1Hook} from './scenes/S1Hook';
import {S2Wish} from './scenes/S2Wish';
import {S3Letter} from './scenes/S3Letter';
import {S4Arrive} from './scenes/S4Arrive';
import {S5Gift} from './scenes/S5Gift';
import {S6Punch} from './scenes/S6Punch';
import {S7Escape} from './scenes/S7Escape';
import {S8Ending} from './scenes/S8Ending';
import {EP06} from './timeline';

loadFonts();

const SCENES: Record<string, React.FC<{scene: TLScene}>> = {
  hook: S1Hook,
  wish: S2Wish,
  letter: S3Letter,
  arrive: S4Arrive,
  gift: S5Gift,
  punch: S6Punch,
  escape: S7Escape,
  ending: S8Ending,
};

/** Only story turns get a drawn transition; the rest are hard cuts or carried by motion (the envelope, the box). */
const TRANSITIONS: Record<string, {kind: TransitionKind; color: string; color2?: string}> = {
  letter: {kind: 'shutter', color: COLORS.red, color2: COLORS.yellow},
  ending: {kind: 'circle', color: '#FDE68A', color2: COLORS.white},
};

/** Caption band per scene: 1460/1500 sits on bodies and desks, below every face. */
const CAPTION_TOP: Record<string, number> = {hook: 1460, wish: 1500, letter: 1460, arrive: 1460, gift: 1460, punch: 1500, escape: 1500, ending: 1460};
const subtitleTop = (f: number) => {
  const s = EP06.scenes.find((x) => f >= x.from && f < x.from + x.durationInFrames);
  return s ? CAPTION_TOP[s.id] : 1460;
};

const sc = (id: string) => EP06.scenes.find((s) => s.id === id)!;
const line = (id: string) => EP06.lines.find((l) => l.id === id)!;

export type Ep06Props = {stem: Stem};

export const Ep06AliNewYear: React.FC<Ep06Props> = ({stem}) => {
  const spans = EP06.lines.filter((l) => !l.placeholder).map((l) => ({from: l.from, to: l.from + l.durationInFrames}));
  const clips = EP06.lines.filter((l) => l.file).map((l) => ({from: l.from, durationInFrames: l.durationInFrames, src: l.file as string}));
  const punch = sc('punch');
  const escape = sc('escape');
  const a03 = line('a03');
  const a04 = line('a04');
  const l15 = line('l15');
  // freeze-frame on Qorbobo's last word: the giant type replaces the caption until the scene ends
  const freeze = punch.from + wordAt(punch, 'q01', 5);
  const total = EP06.durationInFrames;
  // music: bed 1 until Ali's "qani?!", silence for the punchline, a short bed under Ali's request that the record
  // scratch cuts, then the chase bed that runs to the track's own ending on the last frame
  const music1End = a03.from + a03.durationInFrames + 6;
  const scratch = a04.from + a04.durationInFrames + 2;
  const chase = l15.from - 8;
  const TRACK_FRAMES = Math.round(63.9 * 30); // music_newyear.wav: last note decays at ~63.9 s
  return (
    <EpisodeAudioProvider spans={spans} stem={stem}>
      <AbsoluteFill style={{background: COLORS.navy}}>
        {EP06.scenes.map((s) => {
          const C = SCENES[s.id];
          return (
            <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={`scene:${s.id}`}>
              <AudioOffset offset={s.from}>
                <C scene={s} />
              </AudioOffset>
            </Sequence>
          );
        })}
        {/* designed on-screen text replaces captions for: Ali's shout and letter, "QORBOBO KELDI!", the note, the final question */}
        <EpisodeSubtitles lines={EP06.lines} hideIds={['a01', 'a02', 'l08', 'l14', 'l18']} top={subtitleTop} hideRanges={[[freeze, punch.from + punch.durationInFrames]]} />
        {EP06.scenes.map((s) => {
          const t = TRANSITIONS[s.id];
          return t ? <SceneTransition key={`t-${s.id}`} at={s.from} kind={t.kind} color={t.color} color2={t.color2} half={6} /> : null;
        })}
        <Narration clips={clips} />
        <MusicBed src="audio/norm/music_newyear.wav" durationInFrames={music1End} fadeIn={4} fadeOut={14} />
        <MusicBed src="audio/norm/music_newyear.wav" from={escape.from} durationInFrames={scratch - escape.from} trimBefore={Math.round(30.5 * 30)} fadeIn={20} fadeOut={3} extraDb={-2} />
        <MusicBed src="audio/norm/music_newyear.wav" from={chase} durationInFrames={total - chase} trimBefore={Math.max(0, TRACK_FRAMES - (total - chase))} fadeIn={10} fadeOut={12} />
        <SchoolWatermark />
      </AbsoluteFill>
    </EpisodeAudioProvider>
  );
};

export const EP06_DURATION = EP06.durationInFrames;
