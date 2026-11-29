import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AliCharacter, EXPRESSIONS, mixExpression, POSES} from '../../../components/AliCharacter';
import {AnimatedText} from '../../../components/AnimatedText';
import {GiftBox, GoldenEight, LightBeams, Snowfall, Sparkles} from '../../../components/Festive';
import {QORBOBO_FACES, QORBOBO_POSES, QorboboCharacter} from '../../../components/QorboboCharacter';
import {SchoolWatermark} from '../../../components/Watermark';
import {loadFonts} from '../../../fonts';
import {COLORS} from '../../../theme';
import {At, Stage} from '../../../scenes/Stage';
import {F, FestiveRoom} from '../scenes/common';

loadFonts();

/** Cover for Episode 6: Ali, shocked, opens a glowing gift box; Qorbobo beams beside him; a giant golden IELTS 8.0. */
export const Ep06Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: COLORS.navy}}>
    <Stage>
      <FestiveRoom t={30} id="th6" windowX={540} windowY={760} treeX={120} treeScale={0.8} warm={0.9} />
      <rect width={1080} height={1920} fill="#1E1B4B" opacity={0.25} />
      {/* the dream: golden 8.0 bursting out of the box */}
      <g transform="translate(560 1380)">
        <LightBeams t={40} intensity={1} count={14} length={1600} />
      </g>
      <g transform="translate(540 930)">
        <circle r={420} fill={COLORS.yellow} opacity={0.22} />
        <GoldenEight t={30} scale={1.05} />
        <Sparkles t={9} count={14} r={430} seed="th6" color={COLORS.white} />
      </g>
      <QorboboCharacter x={905} y={2010} scale={1.3} face={QORBOBO_FACES.jolly} pose={{...QORBOBO_POSES.wave, lookX: -0.8, lookY: 0.2, headTilt: -6}} frozen />
      <AliCharacter
        x={300}
        y={2060}
        scale={1.6}
        pose={{...POSES.armsUpShock, armL: [150, 25], armR: [70, -40], headTilt: 8, lookX: 0.6, lookY: -0.4}}
        expression={mixExpression(EXPRESSIONS.shocked, EXPRESSIONS.ecstatic, 0.35)}
        handL="open"
        handR="open"
        starEyes={false}
        frozen
        blink={0}
      />
      <g transform="translate(560 1880) scale(1.05)">
        <GiftBox id="th6box" lid={0.42} glow={1} />
      </g>
      <Snowfall t={50} count={50} seed="th6s" opacity={0.85} />
    </Stage>
    <At x={540} y={250}>
      <AnimatedText text={'QORBOBODAN|IELTS 8.0?!'} from={-60} size={128} accentWords={['8.0?!']} accent={COLORS.yellow} rotate={-4} />
    </At>
    <div style={{position: 'absolute', left: 0, right: 0, top: 566, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: COLORS.red, color: COLORS.white, border: `6px solid ${COLORS.navy}`, borderRadius: 999, padding: '10px 36px', fontFamily: F, fontWeight: 900, fontSize: 40, whiteSpace: 'nowrap', transform: 'rotate(2deg)', boxShadow: '5px 7px 0 rgba(0,0,0,0.35)'}}>ALI VA QORBOBO · 6-QISM</div>
    </div>
    <SchoolWatermark />
  </AbsoluteFill>
);
