import { useEffect, useState } from 'react';

function ScrollEnhancements() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let progressFrame: number | null = null;

    function updateScrollProgress() {
      const scrollable = root.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      root.style.setProperty('--scroll-progress', `${Math.min(1, Math.max(0, progress)) * 100}%`);
      setShowBackToTop(window.scrollY > 700);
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
      '.home-page section, .work-page .project-card, .about-page .discipline-card, .about-page .tool-list li, .contact-page .contact-card',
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
    </>
  );
}

export default ScrollEnhancements;
