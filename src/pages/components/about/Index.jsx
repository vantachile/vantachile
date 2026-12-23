import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import styles from '@src/pages/components/about/styles/about.module.scss';
import ScrollChristmasTreeScene from '@src/components/dom/ScrollChristmasTreeScene';

function About() {
  return (
    <section className={styles.root}>
      <div className={clsx(styles.nameContainer, 'layout-block-inner')}>
        <AppearTitle>
          <h1 className={clsx('h1', 'medium')}>Hey, My name&apos;s</h1>
          <h1 className={clsx('h1', 'medium')}>vantachile!</h1>
        </AppearTitle>
      </div>
      <div className={styles.worldContainer}>
        <ScrollChristmasTreeScene />
      </div>
    </section>
  );
}

export default About;
