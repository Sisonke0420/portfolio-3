import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import DesignApproachPage from './components/pages/DesignApproachPage';
import HomePage from './components/pages/HomePage';
import ProjectDetailPage from './components/pages/ProjectDetailPage';
import WorkPage from './components/pages/WorkPage';
import CustomCursor from './components/CustomCursor';
import { GlitchHeadingProvider } from './components/GlitchHeading';
import { InteractionSoundsProvider } from './components/InteractionSounds';
import RubiksCube from './components/RubiksCube';
import { pages, type Page } from './components/pageConfig';
import projects, { getProjectSlug } from './components/projects';
import { designApproaches } from './components/designApproaches';
import './App.css';

type AppProps = {
  initialPath?: string;
};

function getLocation(pathname: string): { page: Page; projectSlug?: string } {
  const basePath = import.meta.env.BASE_URL;
  // Strip Vite's deployment prefix so routes resolve the same on root and subpath hosting.
  const routePath = basePath !== '/' && pathname.startsWith(basePath)
    ? `/${pathname.slice(basePath.length)}`
    : pathname;
  const [, section, projectSlug] = routePath.split('/');
  if (section === 'studio-notes') {
    return { page: 'approach', projectSlug };
  }
  const page = pages.find((item) => item.id === section)?.id ?? 'home';
  return { page, projectSlug: page === 'work' ? projectSlug : undefined };
}

function App({ initialPath }: AppProps) {
  const startingLocation = getLocation(
    initialPath ?? (typeof window === 'undefined' ? '/' : window.location.pathname),
  );
  const [splashState, setSplashState] = useState<'visible' | 'exiting' | 'hidden'>('visible');
  const [currentPage, setCurrentPage] = useState<Page>(startingLocation.page);
  const [projectSlug, setProjectSlug] = useState(startingLocation.projectSlug);
  const selectedProject = projects.find(
    (project) => !project.externalUrl && getProjectSlug(project) === projectSlug,
  );
  const selectedApproach = designApproaches.find((approach) => approach.slug === projectSlug);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSplashState('hidden');
      return;
    }

    const exitTimer = window.setTimeout(() => setSplashState('exiting'), 1000);
    const removeTimer = window.setTimeout(() => setSplashState('hidden'), 1320);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    // Keep client-side back/forward navigation in sync with the route derived from the URL.
    const syncLocation = () => {
      const location = getLocation(window.location.pathname);
      setCurrentPage(location.page);
      setProjectSlug(location.projectSlug);
    };

    window.addEventListener('popstate', syncLocation);
    return () => window.removeEventListener('popstate', syncLocation);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const site = document.querySelector<HTMLElement>('.site');
    if (!site) return;

    const textSelector = [
      '.hero h1', '.home-practice-heading h2', '.home-belief h2',
      '.section-heading h2', '.brief-playground h2', '.page-title',
      '.about-details h2', '.about-collaboration h2', '.developer-practice > h2',
    ].join(', ');
    const textTargets = [...site.querySelectorAll<HTMLElement>(textSelector)]
      .filter((target) => {
        const hasDirectText = [...target.childNodes].some(
          (node) => node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim()),
        );
        return hasDirectText;
      });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          if (entry.boundingClientRect.bottom <= 0) {
            entry.target.setAttribute('data-text-scroll', 'visible');
            observer.unobserve(entry.target);
          }
          return;
        }
        entry.target.setAttribute('data-text-scroll', 'visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    const revealPassedTargets = () => {
      textTargets.forEach((target) => {
        if (
          target.getAttribute('data-text-scroll') === 'pending'
          && target.getBoundingClientRect().bottom <= 0
        ) {
          target.setAttribute('data-text-scroll', 'visible');
          observer.unobserve(target);
        }
      });
    };

    window.addEventListener('scroll', revealPassedTargets, { passive: true });
    textTargets.forEach((target, index) => {
      const alreadyAboveViewport = target.getBoundingClientRect().bottom <= 0;
      target.setAttribute('data-text-scroll', alreadyAboveViewport ? 'visible' : 'pending');
      target.style.setProperty('--text-scroll-delay', `${(index % 5) * 8}ms`);
      if (!alreadyAboveViewport) observer.observe(target);
    });
    const initialScrollCheck = window.requestAnimationFrame(revealPassedTargets);

    return () => {
      window.removeEventListener('scroll', revealPassedTargets);
      window.cancelAnimationFrame(initialScrollCheck);
      observer.disconnect();
      textTargets.forEach((target) => {
        target.removeAttribute('data-text-scroll');
        target.style.removeProperty('--text-scroll-delay');
      });
    };
  }, [currentPage, projectSlug]);

  return (
    <InteractionSoundsProvider>
      <CustomCursor />
      {splashState !== 'hidden' && (
        <div
          className={`splash-screen${splashState === 'exiting' ? ' is-exiting' : ''}`}
          role="region"
          aria-label="Portfolio introduction"
        >
          <div className="splash-content">
            <div className="splash-topline">
              <p className="splash-kicker">A small pause before the pixels</p>
              <span className="splash-index" aria-hidden="true">01 / 04</span>
            </div>
            <div className="splash-brand-row">
              <span
                className="splash-wordmark"
                data-text="{seriously.creative}"
                aria-label="{seriously.creative}"
              >
                <span aria-hidden="true">{'{seriously'}<span>.</span>{'creative}'}</span>
              </span>
              <div className="splash-cube-lockup">
                <RubiksCube />
                <span className="splash-cube-signature" aria-hidden="true">
                  {'{seriously.creative}'}
                </span>
              </div>
            </div>
            <div className="splash-progress"><span /></div>
            <div className="splash-footer">
              <p className="splash-caption">Good ideas. Fewer unnecessary things.</p>
              <span className="splash-location">Johannesburg · South Africa</span>
            </div>
          </div>
        </div>
      )}
      <div className="site">
        <Header
          currentPage={currentPage}
          pages={pages}
        />
        <div className="header-spacer" aria-hidden="true" />
        <GlitchHeadingProvider>
          <main id="main-content" key={currentPage} tabIndex={-1}>
            {currentPage === 'approach' && selectedApproach ? (
              <DesignApproachPage approach={selectedApproach} />
            ) : selectedProject ? (
              <ProjectDetailPage project={selectedProject} />
            ) : (
              <>
                {currentPage === 'home' && <HomePage />}
                {currentPage === 'about' && <AboutPage />}
                {currentPage === 'work' && <WorkPage />}
                {currentPage === 'contact' && <ContactPage />}
              </>
            )}
          </main>
        </GlitchHeadingProvider>
        <Footer />
      </div>
    </InteractionSoundsProvider>
  );
}

export default App;
