import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AliCharacter, EXPRESSIONS, mixExpression, POSES} from '../../../components/AliCharacter';
import {BurstBackground} from '../../../components/AnimatedBackground';
import {AnimatedText} from '../../../components/AnimatedText';
import {MockTestTag} from '../../../components/SeriesCards';
import {SchoolWatermark} from '../../../components/Watermark';
import {loadFonts} from '../../../fonts';
import {COLORS} from '../../../theme';
import {At, Stage} from '../../../scenes/Stage';
import {EssaySheet, F, WordCounter} from '../scenes/common';

loadFonts();

/** Cover for Episode 8: shocked Ali, his short essay and the red "190 / 250" counter. */
export const Ep08Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: COLORS.navy}}>
    <Stage>
      <BurstBackground id="th8" a="#EF4444" b="#7F1D1D" cy={1000} />
      <g transform="translate(320 1000) scale(0.7) rotate(-7)">
        <EssaySheet id="th" mode="short" />
      </g>
      <g transform="translate(770 920) rotate(5) scale(1.05)">
        <WordCounter n={190} tone="bad" />
      </g>
      <AliCharacter x={540} y={2140} scale={1.55} pose={{...POSES.armsUpShock, armL: [150, 25], armR: [150, 25], headTilt: -6, lookX: 0.3, lookY: -0.6}} expression={mixExpression(EXPRESSIONS.shocked, EXPRESSIONS.panic, 0.4)} handL="open" handR="open" frozen blink={0} />
    </Stage>
    <At x={540} y={240}>
      <AnimatedText text={'190 SO‘Z?!|BALL TUSHDI!'} from={-60} size={110} accentWords={['190', 'TUSHDI!']} accent={COLORS.yellow} rotate={-3} />
    </At>
    <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: COLORS.red, color: COLORS.white, border: `6px solid ${COLORS.navy}`, borderRadius: 999, padding: '10px 36px', fontFamily: F, fontWeight: 900, fontSize: 40, whiteSpace: 'nowrap', transform: 'rotate(2deg)', boxShadow: '5px 7px 0 rgba(0,0,0,0.35)'}}>8-QISM · WRITING</div>
    </div>
    <MockTestTag />
    <SchoolWatermark />
  </AbsoluteFill>
);
