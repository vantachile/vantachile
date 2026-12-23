import { useCallback, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import GlassShatter from '@src/pages/projects/components/projectsImages/components/GlassShatter';
import styles from '@src/pages/projects/components/projectsImages/styles/projectImages.module.scss';

function ProjectImages({ project }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const glassControllerRef = useRef(null);
  const handleGlassReady = useCallback((controller) => {
    glassControllerRef.current = controller;
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return undefined;

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray('[data-gallery-item]');
      const media = gsap.matchMedia();

      media.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
        const getDistance = () => Math.max(0, track.scrollWidth - root.clientWidth);
        // The first part of the pinned scroll is reserved for the glass impact.
        // Only after the pane starts breaking does the film strip emerge and travel.
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            scroller: document.querySelector('main'),
            start: 'top top',
            end: () => `+=${Math.max(window.innerHeight * 2.35, getDistance() * 1.7)}`,
            scrub: 0.8,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => glassControllerRef.current?.setProgress(self.progress),
            onRefresh: (self) => glassControllerRef.current?.setProgress(self.progress),
          },
        });
        timeline.set(track, { x: 0, autoAlpha: 0, scale: 0.975, transformOrigin: '50% 50%' }, 0);
        timeline.to(track, { autoAlpha: 1, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.13);
        timeline.to(track, { x: () => -getDistance(), duration: 0.84, ease: 'none' }, 0.16);

        gsap.set(cards, {
          rotateY: (index) => (index % 2 === 0 ? -2.5 : 2.5),
          rotateX: 0.8,
          z: -10,
          transformPerspective: 1800,
          transformOrigin: '50% 50%',
        });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          glassControllerRef.current?.setProgress(0);
          gsap.set([track, ...cards], { clearProps: 'all' });
        };
      });

      media.add('(max-width: 768px), (prefers-reduced-motion: reduce)', () => {
        gsap.set([track, ...cards], { clearProps: 'all' });
      });
      return () => media.revert();
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    const images = root.querySelectorAll('img');
    images.forEach((image) => {
      if (image.complete) return;
      image.addEventListener('load', refresh);
      image.addEventListener('error', refresh);
    });
    const refreshTimer = window.setTimeout(refresh, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      images.forEach((image) => {
        image.removeEventListener('load', refresh);
        image.removeEventListener('error', refresh);
      });
      context.revert();
      glassControllerRef.current?.setProgress(0);
    };
  }, [project.id]);

  const handleImageError = (event, item) => {
    const image = event.currentTarget;
    if (!image.dataset.fallbackTried && item.fallbackSrc && image.src !== item.fallbackSrc) {
      image.dataset.fallbackTried = 'true';
      image.src = item.fallbackSrc;
    } else {
      image.hidden = true;
    }
  };

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-grid-inner')} aria-label={`${project.title} project screenshots`}>
      <div className={styles.galleryViewport}>
        <GlassShatter onReady={handleGlassReady} />
        <div className={styles.galleryTrack} ref={trackRef}>
          {project.images.map((item, index) => (
            <figure data-gallery-item className={styles.galleryItem} key={`${project.id}-${index}`}>
              <div className={styles.imageFrame}>
                <img
                  src={item.src}
                  alt={item.alt || `${project.title} screenshot ${index + 1}`}
                  loading="eager"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                  onError={(event) => handleImageError(event, item)}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectImages;
