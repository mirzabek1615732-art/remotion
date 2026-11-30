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
import {BookingForm, F} from '../scenes/common';

loadFonts();

/** Cover for Episode 7: shocked Ali in headphones; the form with "Witfeld" crossed out and "Whitfield" written in. */
export const Ep07Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: COLORS.navy}}>
    <Stage>
      <BurstBackground id="th7" a="#3B82F6" b="#1E3A8A" cy={1000} />
      <g transform="translate(540 930) scale(0.98) rotate(-3)">
        <BookingForm surname={{text: 'Witfeld', write: 1, cross: 1}} street={{text: 'Petigrew', write: 1, underline: 1}} marks={[{row: 1, ok: false, p: 1}, {row: 2, ok: false, p: 1}]} />
        <text x={40} y={-96} fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={64} fill="#15803D" transform="rotate(-4 40 -96)">
          Whitfield
        </text>
      </g>
      <AliCharacter x={540} y={2140} scale={1.55} pose={{...POSES.armsUpShock, armL: [150, 25], armR: [150, 25], headTilt: -6, lookX: 0.2, lookY: -0.6}} expression={mixExpression(EXPRESSIONS.shocked, EXPRESSIONS.panic, 0.4)} handL="open" handR="open" headphones frozen blink={0} />
    </Stage>
    <At x={540} y={240}>
      <AnimatedText text={'TO‘G‘RI ESHITDI.|XATO YOZDI?!'} from={-60} size={104} accentWords={['XATO', 'YOZDI?!']} accent={COLORS.yellow} rotate={-3} />
    </At>
    <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: COLORS.red, color: COLORS.white, border: `6px solid ${COLORS.navy}`, borderRadius: 999, padding: '10px 36px', fontFamily: F, fontWeight: 900, fontSize: 40, whiteSpace: 'nowrap', transform: 'rotate(2deg)', boxShadow: '5px 7px 0 rgba(0,0,0,0.35)'}}>7-QISM · LISTENING</div>
    </div>
    <MockTestTag />
    <SchoolWatermark />
  </AbsoluteFill>
);
