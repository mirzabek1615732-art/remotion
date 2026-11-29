import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AliCharacter, EXPRESSIONS, POSES} from '../../../components/AliCharacter';
import {Envelope, GiftBox, GoldenEight, HeadphonesProp, NewYearTree, NoteCard, TaskSheet, TitledBook} from '../../../components/Festive';
import {QORBOBO_POSES, QorboboCharacter, runQorbobo} from '../../../components/QorboboCharacter';
import {loadFonts} from '../../../fonts';
import {Stage} from '../../../scenes/Stage';

loadFonts();

/** Dev-only model sheet for Episode 6: Qorbobo faces/poses next to Ali, plus the new props. */
export const Ep06Sheet: React.FC<{page: number}> = ({page}) => (
  <AbsoluteFill style={{background: '#CBD5E1'}}>
    <Stage>
      {page === 0 ? (
        <>
          <QorboboCharacter x={300} y={900} scale={0.95} face="jolly" pose={QORBOBO_POSES.wave} />
          <AliCharacter x={800} y={900} scale={0.95} pose={POSES.stand} expression={EXPRESSIONS.shocked} />
          <QorboboCharacter x={200} y={1800} scale={0.7} face="deadpan" pose={QORBOBO_POSES.explain} />
          <QorboboCharacter x={540} y={1800} scale={0.7} face="scared" tremble={1} pose={QORBOBO_POSES.defend} />
          <QorboboCharacter x={880} y={1800} scale={0.7} face="panic" pose={runQorbobo({...QORBOBO_POSES.stand, bodyTilt: 14}, 0.25)} />
        </>
      ) : (
        <>
          <g transform="translate(250 600)"><GiftBox id="sb" lid={0.6} glow={0.8} /></g>
          <g transform="translate(780 400)"><GoldenEight t={20} scale={0.6} /></g>
          <NewYearTree x={250} y={1300} scale={0.8} t={10} />
          <g transform="translate(780 900)"><TitledBook title="GRAMMAR" sub="IN USE" /></g>
          <g transform="translate(780 1300)"><HeadphonesProp /></g>
          <g transform="translate(540 1650) scale(0.7)"><NoteCard lines={['HAR KUNI', 'SHUG‘ULLAN!']} /></g>
          <g transform="translate(250 1650) scale(0.6)"><Envelope /></g>
          <g transform="translate(900 1650) scale(0.5)"><TaskSheet /></g>
        </>
      )}
    </Stage>
  </AbsoluteFill>
);
