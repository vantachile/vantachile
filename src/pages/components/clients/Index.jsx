import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import Badge from '@src/pages/components/clients/components/Badge';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/clients/styles/clients.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Clients() {
  const isMobile = useIsMobile();
  const textRefs = useRef([]);
  const badgeRefs = useRef([]);
  const rootRef = useRef();
  const windowSize = useWindowSize();

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      if (!isMobile) {
        const vw = (coef) => windowSize.height * (coef / 100);
        textRefs.current.forEach((textRef, index) => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: rootRef.current,
                start: index === 0 ? `top-=${vw(35)}` : `top+=${vw(35 + 5.5555556 * index)}`,
                end: index === 0 ? `bottom-=${vw(35 + 5.5555556 * index)}` : `bottom+=${vw(25)}`,
                toggleActions: 'play none reverse none',
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(textRef, {
              top: `${10 + 30 * index + 5.5555556 * index}vw`,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation(textRefs, rootRef, windowSize, isMobile);
    return () => ctx.kill();
  }, [isMobile, windowSize.height]);

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-grid-inner')}>
      <h1 className={clsx(styles.sectionTitle, 'h1')}>
        <AppearByWords>Experience</AppearByWords>
      </h1>
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>01</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[0] = el;
        }}
        className={styles.first}
      >
        <Badge name="company1" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Siemens</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">Data Mesh Platform. I took part in</div>
            <div className="p-l">developing a corporate data platform:</div>
            <div className="p-l">data source integration, APIs,</div>
            <div className="p-l">distributed systems architecture and</div>
            <div className="p-l">data quality, working alongside</div>
            <div className="p-l">development and analytics teams.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.firstEmpty} />
          <div
            ref={(el) => {
              textRefs.current[0] = el;
            }}
            className={styles.firstText}
          >
            <AppearTitle>
              <h6 className="h6">01</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>Siemens</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">Data Mesh Platform. I took part in</div>
              <div className="p-l">developing a corporate data platform:</div>
              <div className="p-l">data source integration, APIs,</div>
              <div className="p-l">distributed systems architecture and</div>
              <div className="p-l">data quality, working alongside</div>
              <div className="p-l">development and analytics teams.</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
      {!isMobile ? <div className={styles.secondEmpty} /> : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>02</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[1] = el;
        }}
        className={styles.second}
      >
        <Badge name="company2" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>AWS</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">Siemens SAP Migration, 2024. I took</div>
            <div className="p-l">part in cloud infrastructure tasks and</div>
            <div className="p-l">enterprise SAP migration: AWS cloud</div>
            <div className="p-l">services, technical support for the</div>
            <div className="p-l">migration process, monitoring and</div>
            <div className="p-l">system stability checks.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div
            ref={(el) => {
              textRefs.current[1] = el;
            }}
            className={styles.secondText}
          >
            <AppearTitle>
              <h6 className="h6">02</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>AWS</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">Siemens SAP Migration, 2024. I took</div>
              <div className="p-l">part in cloud infrastructure tasks and</div>
              <div className="p-l">enterprise SAP migration: AWS cloud</div>
              <div className="p-l">services, technical support for the</div>
              <div className="p-l">migration process, monitoring and</div>
              <div className="p-l">system stability checks.</div>
            </AppearTitle>
          </div>
          <div className={styles.fourthEmpty} />
        </>
      ) : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>03</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[2] = el;
        }}
        className={styles.third}
      >
        <Badge name="company3" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Microsoft Azure</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">Kyndryl SAP on Azure. Corporate cloud</div>
            <div className="p-l">infrastructure and application</div>
            <div className="p-l">modernisation: system integration,</div>
            <div className="p-l">legacy application analysis,</div>
            <div className="p-l">infrastructure optimisation and support</div>
            <div className="p-l">for the move to cloud architecture.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.fifthEmpty} />
          <div
            ref={(el) => {
              textRefs.current[2] = el;
            }}
            className={styles.thirdText}
          >
            <AppearTitle>
              <h6 className="h6">03</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>Microsoft Azure</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">Kyndryl SAP on Azure. Corporate cloud</div>
              <div className="p-l">infrastructure and application</div>
              <div className="p-l">modernisation: system integration,</div>
              <div className="p-l">legacy application analysis,</div>
              <div className="p-l">infrastructure optimisation and support</div>
              <div className="p-l">for the move to cloud architecture.</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default Clients;
