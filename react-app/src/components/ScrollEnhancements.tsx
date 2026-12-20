import { useEffect, useRef, useState } from 'react';
import ScrollCharacter from './ScrollCharacter';

function ScrollEnhancements() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const characterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let progressFrame: number | null = null;

    function updateScrollProgress() {
      const scrollable = root.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      root.style.setProperty('--scroll-progress', `${Math.min(1, Math.max(0, progress)) * 100}%`);
      setShowBackToTop(window.scrollY > 700);
      if (characterRef.current) {
        if (!prefersReducedMotion) {
          characterRef.current.style.setProperty(
            '--character-turn',
            `${((progress - 0.5) * 36).toFixed(2)}deg`,
          );
          characterRef.current.style.setProperty(
            '--character-tilt',
            `${(Math.sin(progress * Math.PI * 4) * 9).toFixed(2)}deg`,
          );
          characterRef.current.style.setProperty(
            '--character-float',
            `${(Math.sin(progress * Math.PI * 6) * 12).toFixed(2)}px`,
          );
          characterRef.current.style.setProperty(
            '--character-wave',
            `${(Math.sin(progress * Math.PI * 10) * 24).toFixed(2)}deg`,
          );
        }
      }
      progressFrame = null;
    }

    function handleScroll() {
      if (progressFrame === null) {
        progressFrame = window.requestAnimationFrame(updateScrollProgress);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      root.style.setProperty('--spot-x', `${event.clientX}px`);
      root.style.setProperty('--spot-y', `${event.clientY}px`);

      const tiltTarget = (event.target as Element | null)?.closest('.hero-artwork, .project-card');
      if (tiltTarget instanceof HTMLElement) {
        const rect = tiltTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        tiltTarget.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
        tiltTarget.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`);
        tiltTarget.style.setProperty('--image-x', `${(-x * 8).toFixed(2)}px`);
        tiltTarget.style.setProperty('--image-y', `${(-y * 8).toFixed(2)}px`);
      }
    }

    function handlePointerOut(event: PointerEvent) {
      const tiltTarget = (event.target as Element | null)?.closest('.hero-artwork, .project-card');
      if (!(tiltTarget instanceof HTMLElement)) return;
      tiltTarget.style.setProperty('--tilt-x', '0deg');
      tiltTarget.style.setProperty('--tilt-y', '0deg');
      tiltTarget.style.setProperty('--image-x', '0px');
      tiltTarget.style.setProperty('--image-y', '0px');
    }

    updateScrollProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });

    const revealItems = document.querySelectorAll(
      '.home-page section, .about-page .about-layout, .about-page .about-details, .about-tools > .eyebrow, .about-tools > h2, .about-page .tool-list li, .work-page .work-heading, .work-page .work-introduction, .work-page .project-mood-browser, .work-page .project-card, .work-page .work-closing-copy, .contact-page .contact-content, .contact-page .contact-footer',
    );
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    revealItems.forEach((item) => revealObserver.observe(item));
    const textRevealItems = document.querySelectorAll<HTMLElement>(
      '.hero h1, .home-page h2, .home-page .hero-description, .home-practice-grid h3, .home-practice-grid article > p:not(.discipline-number), .home-belief-copy > p, .brief-playground .brief-prompt, .about-page h2, .about-page .large-copy, .about-page .about-ai-copy, .about-details > div > p, .work-page h2, .work-page .work-heading > p, .work-page .work-introduction, .project-card h3, .project-card .project-summary, .contact-page h2, .contact-page .large-copy, .contact-page .contact-aside, .contact-guidance > p:last-child',
    );
    textRevealItems.forEach((item, index) => {
      item.classList.add('scroll-text-reveal');
      item.style.setProperty('--text-reveal-delay', `${(index % 4) * 55}ms`);
      revealObserver.observe(item);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      if (progressFrame !== null) window.cancelAnimationFrame(progressFrame);
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <button
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Back to the top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span aria-hidden="true">↑</span>
      </button>
      <ScrollCharacter ref={characterRef} />
    </>
  );
}

export default ScrollEnhancements;
