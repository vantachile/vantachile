import ChessScene from '@src/pages/about/components/chess/ChessScene';
import { useState } from 'react';
import clsx from 'clsx';
import styles from '@src/pages/about/components/hero/styles/hero.module.scss';

function Hero() {
  const [shown, setShown] = useState(false);
  return (
    <section className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>ABOUT / THE WAY I THINK</span>
        <h1 className="h1">A little strategy goes a long way.</h1>
      </div>
      <div className={styles.content}>
        <div className={styles.sceneColumn}>
          <div className={styles.scene}>
            <ChessScene onReveal={() => setShown(true)} />
          </div>
          <p className={styles.hint}>DRAG TO ROTATE · SELECT A PIECE TO PLAY</p>
        </div>
        <div className={clsx(styles.copy, shown && styles.shown)}>
          <span className={styles.eyebrow}>A DIFFERENT KIND OF PLAYGROUND</span>
          <h2 className="h2">Think ahead. Stay curious.</h2>
          <p>
            I have always liked the balance between logic and creativity. Chess is a good reminder that every move has a reason, every detail matters and the best solution is not always the loudest one.
          </p>
          <p>
            That is how I approach development too. I look at the whole picture, make deliberate decisions and keep refining until the experience feels natural.
          </p>
          <div className={styles.signature}>
            <span>THE PROCESS</span>
            <strong>Curiosity, craft and a clear next move.</strong>
          </div>
        </div>
      </div>
      <div className={styles.footerLine}>
        <span>VANTACHILE</span>
        <span>BUILT WITH INTENTION</span>
        <span>01 / 64</span>
      </div>
    </section>
  );
}

export default Hero;
